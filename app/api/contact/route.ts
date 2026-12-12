import { Resend } from 'resend';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// ---- Limits --------------------------------------------------------------
const MAX_BODY_BYTES = 10_000;
const LIMITS = { name: 100, email: 254, message: 4000 };
const MIN_MESSAGE = 10;
const MIN_FILL_MS = 2500; // a human takes longer than this to fill the form
const MAX_FILL_MS = 6 * 60 * 60 * 1000;
const RATE = { perIp: 5, perIpWindowS: 600, global: 40, globalWindowS: 3600 };

const json = (body: Record<string, unknown>, status = 200) =>
	NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

// ---- Sanitising ------------------------------------------------------------
// Remove control characters (including CR and LF, which enable email header injection).
const stripControls = (s: string) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u2028\u2029]/g, '');
const oneLine = (s: string) => stripControls(s).replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

// ---- Origin check (CSRF / cross-site posting) -----------------------------
function originAllowed(request: Request): boolean {
	const origin = request.headers.get('origin');
	if (!origin) return request.headers.get('sec-fetch-site') === 'same-origin';
	let host: string;
	try {
		host = new URL(origin).host;
	} catch {
		return false;
	}
	const allowed = new Set<string>([request.headers.get('host') ?? '']);
	for (const extra of (process.env.SITE_ORIGINS ?? '').split(',')) {
		const e = extra.trim();
		if (e) allowed.add(e);
	}
	return allowed.has(host);
}

// ---- Rate limiting ---------------------------------------------------------
// With UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN set, counters are shared across all
// serverless instances. Without them, an in-memory counter is used: fine locally and a speed bump
// on one instance, but not a real limit on serverless.
type Bucket = { n: number; reset: number };
const memory: Map<string, Bucket> = ((globalThis as unknown as { __contactRate?: Map<string, Bucket> }).__contactRate ??= new Map());

async function hit(key: string, windowS: number): Promise<number> {
	const url = process.env.UPSTASH_REDIS_REST_URL;
	const token = process.env.UPSTASH_REDIS_REST_TOKEN;
	if (url && token) {
		try {
			const res = await fetch(`${url}/pipeline`, {
				method: 'POST',
				headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
				body: JSON.stringify([['INCR', key], ['EXPIRE', key, String(windowS), 'NX']]),
				cache: 'no-store',
			});
			const data = (await res.json()) as Array<{ result?: number }>;
			if (typeof data?.[0]?.result === 'number') return data[0].result;
		} catch {
			// fall through to memory
		}
	}
	const now = Date.now();
	const b = memory.get(key);
	if (!b || b.reset < now) {
		memory.set(key, { n: 1, reset: now + windowS * 1000 });
		if (memory.size > 5000) for (const [k, v] of memory) if (v.reset < now) memory.delete(k);
		return 1;
	}
	b.n += 1;
	return b.n;
}

function clientIp(request: Request): string {
	const fwd = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
	return fwd || request.headers.get('x-real-ip') || 'unknown';
}

// ---- Cloudflare Turnstile (optional, enabled by TURNSTILE_SECRET_KEY) -----
async function turnstileOk(token: unknown, ip: string): Promise<boolean> {
	const secret = process.env.TURNSTILE_SECRET_KEY;
	if (!secret) return true;
	if (typeof token !== 'string' || !token || token.length > 2048) return false;
	try {
		const body = new URLSearchParams({ secret, response: token });
		if (ip !== 'unknown') body.set('remoteip', ip);
		const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body, cache: 'no-store' });
		const data = (await res.json()) as { success?: boolean };
		return data.success === true;
	} catch {
		return false;
	}
}

export async function POST(request: Request) {
	// 1. Only our own pages may post here, and only JSON.
	if (!originAllowed(request)) return json({ error: 'Forbidden.' }, 403);
	if (!(request.headers.get('content-type') ?? '').toLowerCase().startsWith('application/json')) {
		return json({ error: 'Unsupported content type.' }, 415);
	}

	// 2. Bound the body before parsing it.
	const declared = Number(request.headers.get('content-length') ?? '0');
	if (declared > MAX_BODY_BYTES) return json({ error: 'Message is too large.' }, 413);
	const raw = await request.text();
	if (raw.length > MAX_BODY_BYTES) return json({ error: 'Message is too large.' }, 413);

	let data: unknown;
	try {
		data = JSON.parse(raw);
	} catch {
		return json({ error: 'Invalid request.' }, 400);
	}
	if (!data || typeof data !== 'object' || Array.isArray(data)) return json({ error: 'Invalid request.' }, 400);
	const input = data as Record<string, unknown>;

	// 3. Rate limit before doing any real work.
	const ip = clientIp(request);
	const [perIp, global] = await Promise.all([hit(`contact:ip:${ip}`, RATE.perIpWindowS), hit('contact:global', RATE.globalWindowS)]);
	if (perIp > RATE.perIp || global > RATE.global) {
		return NextResponse.json({ error: 'Too many messages. Please try again later.' }, { status: 429, headers: { 'Cache-Control': 'no-store', 'Retry-After': String(RATE.perIpWindowS) } });
	}

	// 4. Bot traps. Bots get a believable success so they learn nothing.
	const fake = () => json({ ok: true });
	if (typeof input.website === 'string' && input.website.trim() !== '') return fake(); // honeypot
	const startedAt = Number(input.startedAt);
	const took = Date.now() - startedAt;
	if (!Number.isFinite(startedAt) || took < MIN_FILL_MS || took > MAX_FILL_MS) return fake();
	if (!(await turnstileOk(input.turnstileToken, ip))) return json({ error: 'Could not verify you are human. Please try again.' }, 400);

	// 5. Validate and sanitise. Every field must be a string of sensible length.
	if (typeof input.name !== 'string' || typeof input.email !== 'string' || typeof input.message !== 'string') {
		return json({ error: 'Name, email and message are required.' }, 400);
	}
	const name = oneLine(input.name);
	const email = oneLine(input.email).toLowerCase();
	const message = stripControls(input.message.replace(/\r\n?/g, '\n')).trim();

	if (!name || name.length > LIMITS.name) return json({ error: 'Please enter your name (up to 100 characters).' }, 400);
	if (!email || email.length > LIMITS.email || !EMAIL.test(email)) return json({ error: 'Please enter a valid email address.' }, 400);
	if (message.length < MIN_MESSAGE || message.length > LIMITS.message) {
		return json({ error: `Message must be ${MIN_MESSAGE} to ${LIMITS.message} characters.` }, 400);
	}

	// 6. Send. Plain text only: nothing the visitor typed is ever rendered as HTML.
	const apiKey = process.env.RESEND_API_KEY;
	const to = process.env.CONTACT_EMAIL;
	if (!apiKey || !to) {
		console.error('Contact form is not configured: set RESEND_API_KEY and CONTACT_EMAIL.');
		return json({ error: 'Messages are unavailable right now. Please email me directly.' }, 503);
	}
	try {
		const resend = new Resend(apiKey);
		const { error } = await resend.emails.send({
			from: process.env.CONTACT_FROM || 'Portfolio contact <onboarding@resend.dev>',
			to,
			replyTo: email,
			subject: `Portfolio message from ${name}`.slice(0, 150),
			text: `Name: ${name}\nEmail: ${email}\n\n${message}\n`,
		});
		if (error) throw new Error(error.message);
		return json({ ok: true });
	} catch (err) {
		console.error('Contact form send failed:', err instanceof Error ? err.message : 'unknown error');
		return json({ error: 'Could not send your message. Please email me directly.' }, 502);
	}
}

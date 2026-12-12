'use client';

import { useRef, useState } from 'react';
import Script from 'next/script';

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const field =
	'w-full px-3 py-2.5 bg-paper-light border-2 border-ink rounded-lg text-ink placeholder:text-ink-soft focus:outline-none focus-visible:ring-4 focus-visible:ring-line-blue/40';

export default function ContactForm() {
	const [formData, setFormData] = useState({ name: '', email: '', message: '' });
	const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
	const [errorMessage, setErrorMessage] = useState('');
	const startedAt = useRef(Date.now());
	const formRef = useRef<HTMLFormElement>(null);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setStatus('loading');
		setErrorMessage('');

		try {
			const el = (n: string) => (formRef.current?.elements.namedItem(n) as HTMLInputElement | null)?.value ?? '';
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ ...formData, website: el('website'), startedAt: startedAt.current, turnstileToken: el('cf-turnstile-response') }),
			});
			const data = await response.json();
			if (!response.ok) throw new Error(data.error || 'Failed to send message');

			setStatus('success');
			setFormData({ name: '', email: '', message: '' });
		} catch (error) {
			setStatus('error');
			setErrorMessage(error instanceof Error ? error.message : 'Failed to send message');
		}
	};

	return (
		<form ref={formRef} className="space-y-5" onSubmit={handleSubmit}>
			{/* Honeypot: invisible to people and assistive tech, tempting to bots. */}
			<div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
				<label htmlFor="website">Leave this field empty</label>
				<input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
			</div>
			<div>
				<label htmlFor="name" className="block text-sm font-semibold mb-1.5">Name</label>
				<input type="text" id="name" required autoComplete="name" className={field} value={formData.name} onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))} />
			</div>
			<div>
				<label htmlFor="email" className="block text-sm font-semibold mb-1.5">Email</label>
				<input type="email" id="email" required autoComplete="email" className={field} value={formData.email} onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))} />
			</div>
			<div>
				<label htmlFor="message" className="block text-sm font-semibold mb-1.5">Message</label>
				<textarea id="message" required rows={5} className={`${field} resize-y`} value={formData.message} onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))} />
			</div>

			{TURNSTILE_SITE_KEY && (
				<>
					<Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
					<div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="light" />
				</>
			)}

			<button type="submit" disabled={status === 'loading'} className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed">
				{status === 'loading' ? 'Sending…' : 'Send message'}
			</button>

			<p role="status" aria-live="polite" className="min-h-6 text-sm font-semibold">
				{status === 'success' && <span className="text-line-green-ink">Message sent. I will reply to the address you gave.</span>}
				{status === 'error' && <span className="text-line-red-ink">{errorMessage} You can also email me directly.</span>}
			</p>
		</form>
	);
}

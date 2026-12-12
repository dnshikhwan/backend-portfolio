// Content source: GitHub profile and project READMEs (fetched 2026-12-12), and the owner's résumé (PDF in public/resume.pdf).

export type Station = { name: string; detail: string; planned?: boolean };

export type Line = {
	id: 'socialpulse' | 'optitruck' | 'ingestion' | 'lindung';
	name: string;
	tagline: string;
	status: string;
	proves: string;
	stamp: 'dash' | 'ok' | 'plain';
	summary: string;
	stations: Station[];
	note?: string;
	stack: string[];
	links: { label: string; href: string }[];
};

export const lines: Line[] = [
	{
		id: 'socialpulse',
		name: 'SocialPulse AI',
		tagline: 'Analytics platform for top YouTube creators',
		status: 'In progress',
		proves: 'Idempotent daily ingestion into a Parquet lake on Google Cloud, 60+ tests, keyless CI with Workload Identity Federation. Phase 1 built; the rest is planned.',
		stamp: 'dash',
		summary:
			'Tracks top creators every day, turns raw API data into tested historical analytics, and lets anyone ask an AI copilot about the numbers. Infrastructure is Terraform on Google Cloud; CI/CD on GitHub Actions authenticates with Workload Identity Federation, so no keys are stored.',
		stations: [
			{ name: 'YouTube API', detail: 'Daily snapshots of subscribers, views, likes and comments, so growth can be measured over time. Quota use stays low with uploads-playlist reads, batched calls and capped comment sampling.' },
			{ name: 'Polars ingest', detail: 'Daily and idempotent: re-running a day does not duplicate data.' },
			{ name: 'Parquet lake on GCS', detail: 'Date-partitioned Bronze layer on Google Cloud Storage.' },
			{ name: 'dbt + DuckDB', detail: 'Bronze to Silver to Gold, with growth and engagement marts.' },
			{ name: 'Data tests', detail: 'Tests on every grain of the warehouse models.' },
			{ name: 'Dagster', detail: 'Orchestration with a test-gated publish step and Discord alerting.', planned: true },
			{ name: 'AI copilot', detail: 'Text-to-SQL for the exact numbers, RAG over comments for the why.', planned: true },
		],
		stack: ['Python', 'Polars', 'dbt', 'DuckDB', 'GCS', 'Terraform', 'GitHub Actions'],
		links: [{ label: 'Repository', href: 'https://github.com/dnshikhwan/socialpulse' }],
	},
	{
		id: 'optitruck',
		name: 'OptiTruck',
		tagline: 'Truck load and route optimisation (final-year project)',
		status: 'Live demo',
		proves: 'p95 API latency under 70 ms across 2,830 requests at 20 concurrent users, 0 errors, with 5 packing solvers on BullMQ worker threads.',
		stamp: 'ok',
		summary:
			'A multi-tenant NestJS API for companies, invitations, drivers, trucks and shipments, with JWT auth, PostgreSQL (TypeORM) and Redis caching. Moving the optimisation to BullMQ worker threads cut event-loop blocking by 3.7 seconds per job. Deployed on AWS EC2 (Docker, Nginx, SSL) and Vercel, with an interactive Three.js load viewer and English/Russian i18n. Validated on 30 benchmark instances and defended in July 2026.',
		stations: [
			{ name: 'Shipment', detail: 'A company submits cargo and a truck to plan.' },
			{ name: 'BullMQ queue', detail: 'Long optimisation jobs run on BullMQ queues and worker threads.' },
			{ name: '3D packing', detail: 'Five solvers run on the same load: Greedy, First-Fit Decreasing, Bottom-Left-Fill, Extreme Point and GRASP/VND.' },
			{ name: 'Rule checks', detail: 'Each plan is checked against centre of gravity, fragility, support and LIFO unloading for multi-stop routes.' },
			{ name: '2-opt route', detail: 'Delivery routes start from nearest-neighbour construction, then 2-opt improvement.' },
			{ name: 'Live progress', detail: 'Progress is pushed to the browser over Socket.IO.' },
		],
		stack: ['TypeScript', 'NestJS', 'PostgreSQL', 'Redis', 'BullMQ', 'Socket.IO', 'React'],
		links: [
			{ label: 'Live demo', href: 'https://optitruck.danishikhwan.dev' },
			{ label: 'Server repo', href: 'https://github.com/dnshikhwan/optitruck-server' },
			{ label: 'Client repo', href: 'https://github.com/dnshikhwan/optitruck-client' },
		],
	},
	{
		id: 'ingestion',
		name: 'Document Ingestion Pipeline',
		tagline: 'Local extraction of invoices and financial reports (English and Malay)',
		status: 'Learning project',
		proves: '0 of 134 corrupted copies of one real invoice marked verified; 99.58% of cells read correctly on synthetic invoices; 340+ tests in CI.',
		stamp: 'plain',
		summary:
			'Turns a PDF or image into Markdown and structured tables, then uses arithmetic to decide whether the numbers it read can be trusted. Free and local: no paid APIs, and documents never leave the machine. Prompts were tuned on one real invoice, so held-out real invoices are the next test.',
		stations: [
			{ name: 'PDF or image', detail: 'Invoices and financial reports.' },
			{ name: 'Docling', detail: 'Text, tables and layout. Used first because a vision model on every page is slow and can invent digits.' },
			{ name: 'Model labels', detail: 'A local Qwen model labels what each table, column and row is. Code copies every value from Docling cells: the model never writes a number that is stored.' },
			{ name: 'Arithmetic checks', detail: 'Line items, subtotals, tax and totals must reconcile.' },
			{ name: 'Result status', detail: 'verified, unverified or low_confidence. A number that could not be checked is never reported as correct.' },
		],
		note: 'Not affiliated with Reducto, whose product it takes after.',
		stack: ['Python', 'FastAPI', 'Docling', 'llama.cpp (Qwen 4B)', 'Next.js', 'pytest', 'Vitest'],
		links: [{ label: 'Repository', href: 'https://github.com/dnshikhwan/reducto-clone' }],
	},
	{
		id: 'lindung',
		name: 'Lindung.ai',
		tagline: 'A PII-safe RAG gateway for banking (lindung is Malay for "to protect")',
		status: 'Design phase',
		proves: 'Masking before the model sees anything, and an audited reveal. Design written, no code yet.',
		stamp: 'dash',
		summary:
			'Documents and questions pass through a masking layer before they reach a language model, so the model and the vector store only ever see tokens such as [NRIC_7F3A91]. The architecture is written; no code has been built yet.',
		stations: [
			{ name: 'Extract', detail: 'Text, tables and image descriptions, in the trusted zone.', planned: true },
			{ name: 'Validate', detail: 'Quality checks before anything is masked.', planned: true },
			{ name: 'Mask', detail: 'Malaysian PII (NRIC, phone, email, cards, bank accounts) replaced by deterministic tokens.', planned: true },
			{ name: 'Chunk', detail: 'Chunking, validation, embedding and indexing run on masked data only.', planned: true },
			{ name: 'Audited reveal', detail: 'Authorised staff can restore real values, and every access is recorded.', planned: true },
		],
		note: 'A portfolio and learning project with synthetic data only. It makes no claim of PDPA or BNM compliance.',
		stack: ['Java', 'Spring Boot', 'Next.js', 'Python', 'FastAPI', 'Kafka', 'Qdrant'],
		links: [{ label: 'Repository', href: 'https://github.com/dnshikhwan/lindung.ai' }],
	},
];

export const moreProjects = [
	{ name: 'Emaily', what: 'Email campaigns with scheduled sending via job queues', stack: 'NestJS, PostgreSQL, Redis, BullMQ, Docker', href: 'https://github.com/dnshikhwan/emaily' },
	{ name: 'URL Shortener', what: 'Short links with Redis caching and click analytics', stack: 'NestJS, PostgreSQL, Redis', href: 'https://github.com/dnshikhwan/url-shortener-redis' },
	{ name: 'NotifyHub', what: 'Webhooks as a service', stack: 'NestJS, TypeScript', href: 'https://github.com/dnshikhwan/notifyhub-server' },
	{ name: 'Real-Time Chat', what: 'WebSocket messaging app with AI features (internship project)', stack: 'Node.js, Socket.IO, MongoDB, React', href: 'https://github.com/dnshikhwan/message.io-prod' },
	{ name: 'MMASO Platform', what: 'Learning dashboard for Malaysian students at MAI: announcements, notes, admin panel', stack: 'React, TypeScript', href: 'https://github.com/dnshikhwan/mmaso_platform' },
	{ name: 'Calorie Tracker', what: 'Food logging with daily calorie totals, run as three Docker containers', stack: 'Next.js, NestJS, Prisma, PostgreSQL, Docker', href: 'https://github.com/dnshikhwan/calorie-tracker' },
];

export const background = [
	{ when: 'Sep – Nov 2026', what: 'Digital Operation Engineer (contract)', where: "Ask4Key Sdn Bhd. Built the vector database and retrieval layer behind an internal RAG assistant for engineers." },
	{ when: 'Dec 2024 – Feb 2025', what: 'Backend Developer Intern', where: 'PixelPro Sdn Bhd. Real-time messaging (MongoDB, Socket.IO, Express, React): 20% lower message latency, OTP-based MFA, automated role-based access control.' },
	{ when: 'May – Jul 2021', what: 'Junior Application Developer (contract)', where: 'HPCS Sdn Bhd. Client admin panels in React, a library of 20+ reusable components.' },
	{ when: '2022 – 2026', what: 'B.Sc. Software Engineering, CGPA 4.35/5', where: 'Moscow Aviation Institute, Russia' },
	{ when: '2020', what: 'Young Malaysian Digital Hero', where: 'Awarded by YB Gobind Singh Deo' },
	{ when: '2019', what: '2nd place', where: 'Young Founder Summit Asia' },
];

export const skills = [
	{ area: 'AI and LLM', items: 'RAG, vector databases, local LLM inference (llama.cpp), Docling, OpenAI API, JSON-schema output validation' },
	{ area: 'Backend', items: 'TypeScript, Node.js, NestJS, Express, FastAPI, Django, GraphQL, REST, WebSockets, Socket.IO, BullMQ' },
	{ area: 'Data', items: 'Python, Polars, dbt, DuckDB, Dagster, Parquet, PostgreSQL, Redis, MongoDB, Prisma, TypeORM' },
	{ area: 'DevOps and testing', items: 'Docker, GitHub Actions, AWS (EC2, S3), Google Cloud, Terraform, Nginx, k6, Jest, Vitest, pytest' },
	{ area: 'Frontend', items: 'React, Next.js, TailwindCSS, Three.js' },
];

export const contact = {
	email: 'danishikhwn03@gmail.com',
	github: 'https://github.com/dnshikhwan',
	linkedin: 'https://www.linkedin.com/in/ahmad-danish-ikhwan',
	resume: '/resume.pdf',
};

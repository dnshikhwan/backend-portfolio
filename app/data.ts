// Content source: GitHub profile and project READMEs (fetched 2026-12-12), and the owner's résumé (PDF in public/resume.pdf).

export type Station = { name: string; detail: string; planned?: boolean };

export type Line = {
	id: 'optitruck' | 'ingestion' | 'socialpulse';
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
		id: 'optitruck',
		name: 'OptiTruck',
		tagline: 'Truck load and route optimisation (final-year project)',
		status: 'Live demo',
		proves: 'p95 API latency under 70 ms across 2,830 k6 requests at 20 concurrent users, 0 errors, with 5 packing solvers on BullMQ worker threads.',
		stamp: 'ok',
		summary:
			'A multi-tenant NestJS API for companies, invitations, drivers, trucks and shipments, with JWT auth, PostgreSQL and Redis caching. Moving the optimisation to BullMQ worker threads cut Node.js event-loop blocking by 3.7 seconds per job. Deployed on AWS EC2 (Docker, Nginx, SSL) and Vercel, with an interactive Three.js load viewer and English/Russian i18n. Validated across 30 benchmark instances and defended in July 2026.',
		stations: [
			{ name: 'Shipment', detail: 'A company submits cargo and a truck to plan.' },
			{ name: 'BullMQ queue', detail: 'Long optimisation jobs run on BullMQ queues and worker threads.' },
			{ name: '3D packing', detail: 'Five solvers run on the same load: Greedy, First-Fit Decreasing, Bottom-Left-Fill, Extreme Point and GRASP/VND.' },
			{ name: 'Rule checks', detail: 'Each plan is checked against centre of gravity, fragility, support and LIFO unloading for multi-stop routes.' },
			{ name: '2-opt route', detail: 'Delivery routes start from nearest-neighbour construction, then 2-opt improvement.' },
			{ name: 'Live progress', detail: 'Progress is pushed to the browser over Socket.IO.' },
		],
		stack: ['TypeScript', 'NestJS', 'PostgreSQL', 'Redis', 'BullMQ', 'Socket.IO', 'React', 'Three.js', 'AWS EC2', 'k6'],
		links: [
			{ label: 'Live demo', href: 'https://optitruck.danishikhwan.dev' },
			{ label: 'Server repo', href: 'https://github.com/dnshikhwan/optitruck-server' },
			{ label: 'Client repo', href: 'https://github.com/dnshikhwan/optitruck-client' },
		],
	},
	{
		id: 'ingestion',
		name: 'Local Invoice Ingestion Engine',
		tagline: 'Hallucination-safe local extraction of invoices and financial reports (EN/MS)',
		status: 'Shipped (Local + CI)',
		proves: '99.58% cell accuracy on synthetic invoices, 100% of 134 corrupted invoice mutations rejected via arithmetic checks, and 340+ automated tests in GitHub Actions CI.',
		stamp: 'ok',
		summary:
			'Parses PDFs and images into Markdown and structured tables using Docling, restricting a local 4B Qwen model (llama.cpp) strictly to table labeling while deterministic Python copies every numeric value so the model never writes numbers. Includes a Next.js human-in-the-loop review dashboard backed by 340+ pytest and Vitest tests in CI.',
		stations: [
			{ name: 'PDF or image', detail: 'Invoices and financial reports processed locally with zero paid APIs.' },
			{ name: 'Docling', detail: 'Text, tables and layout extracted deterministically before any LLM step.' },
			{ name: 'Model labels', detail: 'A local Qwen 4B model labels what each table, column and row is. Code copies every value from Docling cells so the model never writes a number.' },
			{ name: 'Arithmetic checks', detail: 'Line items, subtotals, tax and totals must reconcile; 100% of 134 single-fault mutations caught.' },
			{ name: 'Review UI', detail: 'Next.js review dashboard flags verified, unverified or low_confidence rows.' },
		],
		stack: ['Python', 'FastAPI', 'Docling', 'llama.cpp (Qwen 4B)', 'Next.js', 'pytest', 'Vitest'],
		links: [{ label: 'Repository', href: 'https://github.com/dnshikhwan/reducto-clone' }],
	},
	{
		id: 'socialpulse',
		name: 'SocialPulse',
		tagline: 'Cloud data lake & dbt analytics warehouse for YouTube creator metrics',
		status: 'In progress',
		proves: 'Daily Parquet lake on GCS (Polars), dbt + DuckDB star-schema warehouse (dim_creator, fct_channel_daily, fct_video_daily), Terraform keyless WIF, and 60+ automated tests.',
		stamp: 'dash',
		summary:
			'Idempotent daily YouTube Data API ingestion into a date-partitioned Parquet lake on Google Cloud Storage using Polars, feeding a staged dbt + DuckDB dimensional warehouse with custom generic data-quality tests. Provisioned with Terraform and keyless Workload Identity Federation in GitHub Actions CI/CD.',
		stations: [
			{ name: 'YouTube API', detail: 'Daily snapshots of subscribers, views, likes and comments with low-quota uploads-playlist reads and batched calls.' },
			{ name: 'Polars ingest', detail: 'Daily and idempotent: re-running a day does not duplicate data.' },
			{ name: 'Parquet lake on GCS', detail: 'Date-partitioned Bronze layer on Google Cloud Storage provisioned in Terraform.' },
			{ name: 'dbt + DuckDB', detail: 'Staged SQL models (stg_youtube__*) to star-schema marts (dim_creator, fct_channel_daily, fct_video_daily).' },
			{ name: 'Data tests', detail: '60+ automated pipeline tests plus custom generic dbt data-quality tests.' },
			{ name: 'Dagster', detail: 'Orchestration with a test-gated publish step and Discord alerting.', planned: true },
		],
		stack: ['Python', 'Polars', 'Parquet', 'dbt', 'DuckDB', 'GCS', 'Terraform', 'GitHub Actions'],
		links: [{ label: 'Repository', href: 'https://github.com/dnshikhwan/socialpulse' }],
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
	{ when: 'Sep – Nov 2026', what: 'Digital Operation Engineer (Contract)', where: 'Ask4Key Sdn Bhd. Built the FastAPI, Chroma, and local Gemma RAG backend indexing Delphix and KnowBe4 cybersecurity documentation for private, on-premise engineering search.' },
	{ when: 'Dec 2024 – Feb 2025', what: 'Backend Developer Intern', where: 'PixelPro Sdn Bhd. Built TypeScript/Express/Socket.IO/MongoDB real-time messaging (~40 REST endpoints, 2-step bcrypt + email OTP + tempSession JWT auth, reusable RBAC middleware).' },
	{ when: 'May – Jul 2021', what: 'Junior Application Developer (Contract)', where: 'HPCS Sdn Bhd. Delivered full-stack features across 2 client admin panels in React and REST APIs with a shared library of 20+ reusable components.' },
	{ when: '2022 – 2026', what: 'B.Sc. Software Engineering, CGPA 4.35/5.0', where: 'Moscow Aviation Institute, Russia' },
	{ when: '2020', what: 'Young Malaysian Digital Hero', where: 'Awarded by YB Gobind Singh Deo' },
	{ when: '2019', what: '2nd Place', where: 'Young Founder Summit Asia' },
];

export const skills = [
	{ area: 'Languages', items: 'TypeScript, Python, JavaScript, SQL' },
	{ area: 'Backend & APIs', items: 'Node.js, NestJS, Express.js, FastAPI, REST APIs, WebSockets (Socket.IO), BullMQ' },
	{ area: 'Data & AI', items: 'PostgreSQL, DuckDB, Redis, MongoDB, Polars, Parquet, dbt, Chroma (Vector DB), RAG, local LLM inference (Gemma, llama.cpp), Docling' },
	{ area: 'Cloud & Testing', items: 'Docker, AWS (EC2), Google Cloud Storage, Terraform, Workload Identity Federation, GitHub Actions, Nginx, Vercel, k6, pytest, Vitest' },
	{ area: 'Frontend', items: 'React, Next.js, Three.js' },
];

export const contact = {
	email: 'danishikhwn03@gmail.com',
	github: 'https://github.com/dnshikhwan',
	linkedin: 'https://www.linkedin.com/in/ahmad-danish-ikhwan',
	resume: '/resume.pdf',
};

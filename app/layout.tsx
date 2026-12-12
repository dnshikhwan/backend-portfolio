import './globals.css';
import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';

const title = 'Ahmad Danish Ikhwan | Full Stack AI & Backend Engineer';
const description =
	'Full Stack AI and backend engineer in Shah Alam, Malaysia. RAG retrieval, local LLM document parsing, job queues and data pipelines. Projects: SocialPulse AI, OptiTruck, a local invoice ingestion engine.';

export const metadata: Metadata = {
	metadataBase: new URL('https://danishikhwan.dev'),
	title,
	description,
	keywords: ['Backend Engineer', 'Data Engineer', 'TypeScript', 'Python', 'NestJS', 'dbt', 'DuckDB', 'Google Cloud', 'Terraform', 'Malaysia'],
	authors: [{ name: 'Ahmad Danish Ikhwan' }],
	creator: 'Ahmad Danish Ikhwan',
	openGraph: { title, description, url: 'https://danishikhwan.dev', siteName: 'Ahmad Danish Ikhwan', locale: 'en_MY', type: 'website' },
	twitter: { card: 'summary', title, description },
	robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<head>
				<script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
			</head>
			<body>
				{children}
				<Analytics />
			</body>
		</html>
	);
}

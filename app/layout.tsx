import './globals.css';
import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';

const title = 'Ahmad Danish Ikhwan | Backend & Data Engineer';
const description =
	'Backend and data engineer in Shah Alam, Malaysia. Idempotent ingestion, tested warehouse models, job queues and real-time services. Projects: SocialPulse AI, OptiTruck, a document ingestion pipeline.';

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

import PipelineScene from './components/PipelineScene';
import ScrollMotion from './components/ScrollMotion';
import ProjectRows from './components/ProjectRows';
import ContactForm from './components/ContactForm';
import { moreProjects, background, skills, contact } from './data';

export default function Home() {
	return (
		<>
			<a href="#projects" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:text-paper focus:px-4 focus:py-2">
				Skip to projects
			</a>

			<div className="sheet">
				<header className="flex flex-wrap items-baseline justify-between gap-4 border-b-[3px] border-double border-ink pt-3 pb-3 font-bold">
					<span>Danish Ikhwan</span>
					<nav aria-label="Primary">
						<ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
							<li><a href="#projects" className="hover:underline underline-offset-4 decoration-2">Projects</a></li>
							<li><a href="#background" className="hover:underline underline-offset-4 decoration-2">Background</a></li>
							<li><a href="#contact" className="hover:underline underline-offset-4 decoration-2">Contact</a></li>
						</ul>
					</nav>
				</header>
			</div>

			<main>
				<div className="sheet">
					<section className="hero" aria-labelledby="hero-h">
						<div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-end pt-10 pb-10">
							<h1 id="hero-h" className="hero-title" aria-label="Ahmad Danish Ikhwan">
								{['Ahmad', 'Danish', 'Ikhwan'].map((w) => (
									<span key={w} className="hero-line" aria-hidden="true"><span className="hero-line-in">{w}</span></span>
								))}
							</h1>
							<div>
								<p className="hero-fade text-xl sm:text-2xl font-semibold">Full Stack AI &amp; Backend Engineer</p>
								<p className="hero-fade mt-1 text-ink-soft">Shah Alam, Malaysia · Software Engineering graduate, Moscow Aviation Institute, 2026</p>
								<p className="hero-fade mt-5 max-w-[46ch] leading-relaxed">
									I build backend systems, data pipelines and local LLM tooling that hold up in production: job queues, RAG retrieval, idempotent ingestion and arithmetic-verified document parsing.
								</p>
								<div className="hero-fade mt-6 flex flex-wrap gap-3">
									<a href={contact.resume} className="btn-primary" target="_blank" rel="noopener noreferrer">Download résumé</a>
									<a href={`mailto:${contact.email}`} className="btn-secondary">Email me</a>
								</div>
							</div>
						</div>
						<div className="hero-rail-wrap" aria-hidden="true">
							<div className="hero-rail" data-hero-rail>
								<span className="hero-rail-line" />
								<span className="hero-gate" style={{ left: '22%' }}><i>ingest</i></span>
								<span className="hero-gate" style={{ left: '52%' }}><i>test</i></span>
								<span className="hero-gate" style={{ left: '82%' }}><i>publish</i></span>
								{[0, 1, 2].map((i) => <span key={i} className="hero-packet" data-hero-packet />)}
							</div>
							<p className="hero-rail-hint">Scroll to run the pipeline</p>
						</div>
					</section>
				</div>

				<PipelineScene />

				<div className="sheet">
					<section id="projects" className="scroll-mt-6 pt-20 md:pt-32 pb-14" aria-labelledby="projects-h">
						<h2 id="projects-h" data-rise className="text-3xl md:text-4xl font-extrabold tracking-tight">Statement of work</h2>
						<p className="mt-2 mb-6 text-ink-soft max-w-[62ch]">Four highlighted projects, with the status each one can honestly claim. Open a row to see its pipeline stage by stage.</p>
						<ProjectRows />
						<p className="mt-4 text-sm text-ink-soft max-w-[70ch]">A status is only as strong as what could be checked, the same rule my document pipeline follows. Nothing here is certified or production-audited.</p>
					</section>

					<section className="py-14 border-t-[3px] border-double border-ink" aria-labelledby="more-h">
						<h2 id="more-h" data-rise className="text-3xl md:text-4xl font-extrabold tracking-tight">More projects</h2>
						<div className="mt-8">
							<table className="timetable stack-s w-full">
								<thead className="sr-only">
									<tr><th>Project</th><th>What it is</th><th>Stack</th></tr>
								</thead>
								<tbody>
									{moreProjects.map((p) => (
										<tr key={p.name}>
											<th scope="row" className="font-bold w-[16%]">
												<a href={p.href} className="link-strong" target="_blank" rel="noopener noreferrer">{p.name}<span className="sr-only"> (opens in a new tab)</span></a>
											</th>
											<td>{p.what}</td>
											<td className="text-ink-soft w-[30%]">{p.stack}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</section>

					<section id="background" className="py-14 border-t-[3px] border-double border-ink scroll-mt-6" aria-labelledby="bg-h">
						<h2 id="bg-h" data-rise className="text-3xl md:text-4xl font-extrabold tracking-tight">Background</h2>
						<div className="mt-8 grid gap-12 lg:grid-cols-2">
							<table className="timetable w-full">
								<caption className="sr-only">Education and experience</caption>
								<tbody>
									{background.map((b) => (
										<tr key={b.what}>
											<th scope="row" className="font-semibold w-[8.5rem] whitespace-nowrap text-ink-soft">{b.when}</th>
											<td><span className="font-bold">{b.what}</span><br /><span className="text-ink-soft">{b.where}</span></td>
										</tr>
									))}
								</tbody>
							</table>
							<table className="timetable w-full">
								<caption className="sr-only">Skills by area</caption>
								<tbody>
									{skills.map((s) => (
										<tr key={s.area}>
											<th scope="row" className="font-bold w-[8.5rem]">{s.area}</th>
											<td>{s.items}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
						<p className="mt-8 text-ink-soft">Now: building SocialPulse AI. Learning Dagster, dbt analytics engineering, and LLM-powered data apps (Text-to-SQL and RAG).</p>
					</section>
				</div>

			<section id="contact" className="border-t-[3px] border-double border-ink bg-paper-light scroll-mt-6" aria-labelledby="contact-h">
				<div className="sheet grid gap-12 lg:grid-cols-2 py-16">
					<div>
						<h2 id="contact-h" data-rise className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.02] text-balance">Hiring a full stack AI or backend engineer?</h2>
						<p className="mt-5 max-w-[46ch] text-lg">Open to Full Stack AI, backend and software engineering roles, including graduate trainee. Write to me and I will reply.</p>
						<ul className="mt-8 space-y-3 font-semibold">
							<li><a className="link-strong" href={`mailto:${contact.email}`}>{contact.email}</a></li>
							<li><a className="link-strong" href={contact.github} target="_blank" rel="noopener noreferrer">GitHub<span className="sr-only"> (opens in a new tab)</span></a></li>
							<li><a className="link-strong" href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li>
							<li><a className="link-strong" href={contact.resume} target="_blank" rel="noopener noreferrer">Résumé (PDF)<span className="sr-only"> (opens in a new tab)</span></a></li>
						</ul>
					</div>
					<ContactForm />
				</div>
			</section>
			</main>

			<ScrollMotion />

			<footer className="sheet py-8 text-sm text-ink-soft">Ahmad Danish Ikhwan · Content from GitHub, December 2026</footer>
		</>
	);
}

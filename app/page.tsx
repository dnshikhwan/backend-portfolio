import BenchFigure from './components/BenchFigure';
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

				<main>
					<section className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center pt-10 pb-14">
						<div>
							<h1 className="text-[2.8rem] sm:text-6xl lg:text-[4.4rem] font-extrabold tracking-[-0.035em] leading-[0.95] text-balance">Ahmad Danish Ikhwan</h1>
							<p className="mt-4 text-xl sm:text-2xl font-semibold">Backend &amp; Data Engineer</p>
							<p className="mt-1 text-ink-soft">Shah Alam, Malaysia · Software Engineering graduate, Moscow Aviation Institute</p>
							<p className="mt-5 max-w-[48ch] leading-relaxed">
								I build backend systems and data pipelines that hold up in production: job queues, real-time services, idempotent ingestion and tested warehouse models.
							</p>
							<div className="mt-6 flex flex-wrap gap-3">
								<a href={contact.resume} className="btn-primary" target="_blank" rel="noopener noreferrer">Download résumé</a>
								<a href={`mailto:${contact.email}`} className="btn-secondary">Email me</a>
							</div>
							<p className="mt-5 text-sm text-ink-soft max-w-[48ch]">The machine is my current project, SocialPulse AI. Press a pin to fail a test and watch the gate.</p>
						</div>
						<BenchFigure />
					</section>

					<section id="projects" className="scroll-mt-6 pb-14" aria-labelledby="projects-h">
						<h2 id="projects-h" className="text-3xl md:text-4xl font-extrabold tracking-tight">Statement of work</h2>
						<p className="mt-2 mb-6 text-ink-soft max-w-[62ch]">Four highlighted projects, with the status each one can honestly claim. Open a row to see its pipeline stage by stage.</p>
						<ProjectRows />
						<p className="mt-4 text-sm text-ink-soft max-w-[70ch]">A status is only as strong as what could be checked, the same rule my document pipeline follows. Nothing here is certified or production-audited.</p>
					</section>

					<section className="py-14 border-t-[3px] border-double border-ink" aria-labelledby="more-h">
						<h2 id="more-h" className="text-3xl md:text-4xl font-extrabold tracking-tight">More projects</h2>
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
						<h2 id="bg-h" className="text-3xl md:text-4xl font-extrabold tracking-tight">Background</h2>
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
				</main>
			</div>

			<section id="contact" className="border-t-[3px] border-double border-ink bg-paper-light scroll-mt-6" aria-labelledby="contact-h">
				<div className="sheet grid gap-12 lg:grid-cols-2 py-16">
					<div>
						<h2 id="contact-h" className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.02] text-balance">Looking for a backend or data engineer?</h2>
						<p className="mt-5 max-w-[46ch] text-lg">Open to backend and data engineering roles. Write to me and I will reply.</p>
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

			<footer className="sheet py-8 text-sm text-ink-soft">Ahmad Danish Ikhwan · Content from GitHub, December 2026</footer>
		</>
	);
}

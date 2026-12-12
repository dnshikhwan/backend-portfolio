import { lines } from '../data';

// Statement of highlighted work: one ledger row per project, opening to show its pipeline stages.
export default function ProjectRows() {
	return (
		<div className="ledger" role="list" aria-label="Highlighted projects">
			<div className="ledger-head" aria-hidden="true">
				<span>Project</span>
				<span>What it proves</span>
				<span>Stack</span>
				<span>Status</span>
			</div>
			{lines.map((l) => (
				<details key={l.id} id={l.id} className="ledger-row" role="listitem">
					<summary className="ledger-summary">
						<span className="ledger-name">
							{l.name}
							<small>{l.tagline}</small>
						</span>
						<span className="ledger-proves">{l.proves}</span>
						<span className="ledger-stack">{l.stack.slice(0, 5).join(', ')}</span>
						<span className="ledger-status">
							<span className={`stamp stamp-${l.stamp}`}>{l.status}</span>
							<span className="ledger-more" aria-hidden="true">How it works</span>
						</span>
					</summary>

					<div className="ledger-body">
						<div>
							<p className="max-w-[60ch] leading-relaxed">{l.summary}</p>
							{l.note && <p className="mt-3 max-w-[60ch] text-sm text-ink-soft">{l.note}</p>}
							<ul className="mt-5 flex flex-wrap gap-2" aria-label="Stack">
								{l.stack.map((s) => (
									<li key={s} className="chip">{s}</li>
								))}
							</ul>
							<ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
								{l.links.map((link) => (
									<li key={link.href}>
										<a href={link.href} className="link-strong" target="_blank" rel="noopener noreferrer">
											{link.label}<span className="sr-only"> for {l.name} (opens in a new tab)</span> <span aria-hidden="true">↗</span>
										</a>
									</li>
								))}
							</ul>
						</div>
						<ol className="steps" aria-label={`${l.name} pipeline stages`}>
							{l.stations.map((s) => {
								const planned = l.status === 'Design phase' || s.planned;
								return (
									<li key={s.name} className={planned ? 'step step-planned' : 'step'}>
										<span className="step-name">
											{s.name}
											{planned && <em>{l.status === 'Design phase' ? 'planned' : 'next'}</em>}
										</span>
										<span className="step-detail">{s.detail}</span>
									</li>
								);
							})}
						</ol>
					</div>
				</details>
			))}
		</div>
	);
}

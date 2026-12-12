import { lines } from '../data';

// A pinned, scroll-scrubbed scene (animated by ScrollMotion). It repeats what the statement of work
// below says, so it is hidden from assistive tech and from keyboard focus; the ledger is the accessible copy.
export default function PipelineScene() {
	return (
		<section id="run" className="scene" aria-hidden="true" data-scene>
			<div className="scene-pin">
				<div className="scene-bar">
					<p className="scene-label">Pipeline run</p>
					<div className="scene-progress"><span data-progress /></div>
					<a href="#projects" tabIndex={-1} className="scene-skip">Skip to statement of work</a>
				</div>

				<div className="scene-projects">
					{lines.map((l, pi) => {
						const n = l.stations.length;
						const planned = l.status === 'Design phase';
						return (
							<div key={l.id} className="scene-project" data-project={pi}>
								<div className="scene-head">
									<h3 className="scene-title">{l.name}</h3>
									<p className="scene-meta">
										<span className={`stamp stamp-${l.stamp} stamp-on-dark`}>{l.status}</span>
										<span>{l.tagline}</span>
									</p>
								</div>

								<div className="rail" data-rail>
									<span className="rail-track" />
									<span className="rail-fill" data-fill />
									{l.stations.map((s, i) => {
										const stationPlanned = planned || s.planned;
										return (
											<span key={s.name} className={`node ${stationPlanned ? 'node-planned' : ''}`} data-node style={{ left: `${(i / (n - 1)) * 100}%` }}>
												<span className="node-dot" />
												<span className="node-label">{s.name}</span>
											</span>
										);
									})}
									<span className="packet" data-packet />
								</div>

								<div className="details">
									{l.stations.map((s) => {
										const stationPlanned = planned || s.planned;
										return (
											<div key={s.name} className="detail" data-detail>
												<h4>
													{s.name}
													{stationPlanned && <em>{planned ? 'planned' : 'next'}</em>}
												</h4>
												<p>{s.detail}</p>
											</div>
										);
									})}
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}

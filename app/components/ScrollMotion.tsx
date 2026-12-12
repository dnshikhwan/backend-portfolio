'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// Phones resize the viewport as the address bar hides; do not rebuild the pinned scene each time.
ScrollTrigger.config({ ignoreMobileResize: true });
// Keep animations on wall-clock time so a slow frame does not stretch the intro.
gsap.ticker.lagSmoothing(0);

// All page motion lives here. The page is complete HTML without it; with reduced motion nothing runs.
export default function ScrollMotion() {
	useEffect(() => {
		const mm = gsap.matchMedia();

		mm.add('(prefers-reduced-motion: no-preference)', () => {
			const q = <T extends Element>(sel: string) => gsap.utils.toArray<T>(sel);
			const phone = window.matchMedia('(max-width: 700px)').matches;

			// ---- Hero: name lines rise out of a mask, then the rest settles in ----
			const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
			intro
				.fromTo('.hero-line-in', { yPercent: 115, autoAlpha: 1 }, { yPercent: 0, duration: 1.15, stagger: 0.12 })
				.fromTo('.hero-fade', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.09 }, '-=0.7')
				.fromTo('.hero-rail-wrap', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, '-=0.6');

			// Hero rail: packets run ingest -> test -> publish on a loop, one is held at the gate and let through
			const rail = document.querySelector<HTMLElement>('[data-hero-rail]');
			if (rail) {
				const runs: gsap.core.Timeline[] = [];
				q<HTMLElement>('[data-hero-packet]').forEach((p, i) => {
					const run = gsap.timeline({ repeat: -1, delay: i * 2.2 });
					runs.push(run);
					run.fromTo(p, { x: 0, opacity: 0 }, { opacity: 1, duration: 0.4 }, 0);
					run.fromTo(p, { x: 0 }, { x: () => rail.clientWidth, duration: 6.6, ease: 'none' }, 0);
					run.to(p, { opacity: 0, duration: 0.4 }, 6.2);
				});
				// Stop the loops once the hero is off screen so they do not compete with the scene
				ScrollTrigger.create({
					trigger: '.hero',
					start: 'top bottom',
					end: 'bottom top',
					onToggle: (self) => runs.forEach((r) => (self.isActive ? r.play() : r.pause())),
				});
			}

			// Hero parallax: the name drifts and fades as the pipeline scene approaches
			if (!phone) {
				gsap.to('.hero-title', {
					yPercent: -14,
					opacity: 0.15,
					ease: 'none',
					scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
				});
			}

			// ---- Pinned pipeline run ----
			const scene = document.querySelector<HTMLElement>('[data-scene]');
			if (scene) {
				scene.classList.add('is-live');
				const projects = q<HTMLElement>('[data-project]');
				const tl = gsap.timeline({
					defaults: { ease: 'none' },
					scrollTrigger: {
						trigger: scene,
						start: 'top top',
						end: () => `+=${Math.round(tl.duration() * window.innerHeight * 0.2)}`,
						pin: true,
						scrub: phone ? true : 0.6,
						anticipatePin: 1,
						invalidateOnRefresh: true,
					},
				});
				gsap.set(projects.slice(1), { autoAlpha: 0 });

				projects.forEach((project, pi) => {
					const railEl = project.querySelector<HTMLElement>('[data-rail]')!;
					const nodes = [...project.querySelectorAll<HTMLElement>('[data-node]')];
					const details = [...project.querySelectorAll<HTMLElement>('[data-detail]')];
					const packet = project.querySelector<HTMLElement>('[data-packet]')!;
					const fill = project.querySelector<HTMLElement>('[data-fill]')!;
					const n = nodes.length;
					const xAt = (i: number) => () => (i / (n - 1)) * railEl.clientWidth;

					gsap.set(packet, { xPercent: -50, x: xAt(0) });
					gsap.set(fill, { scaleX: 0, transformOrigin: 'left center' });
					gsap.set(details, { autoAlpha: 0, y: 24 });

					if (pi > 0) {
						tl.to(projects[pi - 1], { autoAlpha: 0, y: -40, duration: 0.6 });
						tl.fromTo(project, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.6 }, '<0.2');
					}

					nodes.forEach((node, i) => {
						const dot = node.querySelector('.node-dot')!;
						const planned = node.classList.contains('node-planned');
						const light = planned
							? { borderColor: '#ff9a85', duration: 0.2 }
							: { backgroundColor: '#46c98a', borderColor: '#46c98a', scale: 1.25, duration: 0.2 };
						if (i > 0) {
							// previous detail leaves as the packet departs; this one arrives as it lands
							tl.to(details[i - 1], { autoAlpha: 0, y: -24, duration: 0.25, ease: 'power2.in' });
							tl.to(packet, { x: xAt(i), duration: 0.6, ease: 'power2.inOut' }, '<');
							tl.to(fill, { scaleX: i / (n - 1), duration: 0.6, ease: 'power2.inOut' }, '<');
							tl.to(details[i], { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' }, '<0.2');
							tl.to(dot, light, '<0.2');
						} else {
							tl.to(dot, light, '>');
							tl.to(details[i], { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' }, '<');
						}
						tl.to({}, { duration: 0.6 });
					});
					tl.to({}, { duration: 0.35 });
				});

				gsap.to('[data-progress]', {
					scaleX: 1,
					ease: 'none',
					scrollTrigger: { trigger: scene, start: 'top top', end: () => `+=${Math.round(tl.duration() * window.innerHeight * 0.2)}`, scrub: true },
				});
			}

			// ---- Statement of work: rows slide in, stamps land ----
			ScrollTrigger.batch('.ledger-row', {
				start: 'top 88%',
				once: true,
				onEnter: (batch) => gsap.from(batch, { y: 36, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' }),
			});
			q<HTMLElement>('.ledger-row .stamp').forEach((stamp) => {
				gsap.from(stamp, {
					scale: 1.7,
					rotation: -14,
					opacity: 0,
					duration: 0.4,
					ease: 'back.out(2.2)',
					scrollTrigger: { trigger: stamp, start: 'top 92%', once: true },
				});
			});

			// ---- Section headings and contact: rise in once ----
			q<HTMLElement>('[data-rise]').forEach((el) => {
				gsap.from(el, { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
			});

			document.fonts?.ready.then(() => ScrollTrigger.refresh());
		});

		return () => mm.revert();
	}, []);

	return null;
}

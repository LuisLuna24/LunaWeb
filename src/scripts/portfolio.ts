import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

(() => {
	if (typeof window === 'undefined') return;

	gsap.registerPlugin(ScrollTrigger);

	const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	if (reduce) {
		gsap.set('[data-hero], [data-hero-mock], [data-reveal]', { clearProps: 'all' });
	} else {
		const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } });
		entrance
			.from('[data-hero]', { y: 24, autoAlpha: 0, duration: 0.75, stagger: 0.09 }, 0.1)
			.from('[data-hero-mock]', { y: 42, autoAlpha: 0, duration: 0.9 }, 0.32);
	}

	function initReveals(): void {
		gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
			if (el.dataset.revealOk) return;
			el.dataset.revealOk = '1';

			if (reduce) {
				gsap.set(el, { clearProps: 'all' });
				return;
			}

			gsap.from(el, {
				y: 16,
				autoAlpha: 0,
				duration: 0.5,
				ease: 'power1.out',
				scrollTrigger: {
					trigger: el,
					start: 'top 88%',
					toggleActions: 'play none none reverse',
				},
			});
		});
	}

	initReveals();

	document.addEventListener('alpine:initialized', () => {
		initReveals();
		ScrollTrigger.refresh();
	});

	(window as unknown as { __lunaRefreshScroll?: () => void }).__lunaRefreshScroll = () =>
		ScrollTrigger.refresh();

	const typeEl = document.getElementById('typewriter');
	if (typeEl) {
		const finalText = typeEl.textContent ?? '';

		if (reduce) {
			typeEl.textContent = finalText;
		} else {
			typeEl.textContent = '';
			let i = 0;

			const tick = (): void => {
				if (i <= finalText.length) {
					typeEl.textContent = finalText.slice(0, i);
					i += 1;
					window.setTimeout(tick, 46);
				}
			};

			window.setTimeout(tick, 900);
		}
	}
})();
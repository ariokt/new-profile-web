import { useEffect } from 'react';
import { onFirstInteraction } from './idle';

// Loads GSAP on the first interaction (every animation here is scroll-driven) and plays `build(timeline)` when the section scrolls into view.
// `skipIfVisible`: for entrance animations, leave content alone if the visitor already
// reached it before GSAP arrived, instead of hiding it and fading it back in.
// `scrollTrigger`: overrides for the trigger, e.g. `scrub` to tie progress to scrolling.
// `build` and `scrollTrigger` must be stable references (defined outside the component).
export function useScrollTimeline(ref, build, { skipIfVisible = false, scrollTrigger } = {}) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cancelled = false;
    let mm;

    const cancelLoad = onFirstInteraction(async () => {
      const { gsap } = await import('./gsap');
      const section = ref.current;
      if (cancelled || !section) return;
      if (skipIfVisible && section.getBoundingClientRect().top < window.innerHeight * 0.8) return;

      mm = gsap.matchMedia(section);
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        build(gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none none',
            ...scrollTrigger,
          },
        }));
      });
    });

    return () => {
      cancelled = true;
      cancelLoad();
      mm?.revert();
    };
  }, [ref, build, skipIfVisible, scrollTrigger]);
}

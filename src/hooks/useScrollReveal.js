import { useEffect } from 'react';

export function useScrollReveal(deps = []) {
  useEffect(() => {
    const root = document.getElementById('main') || document;
    const targets = Array.from(root.querySelectorAll('[data-reveal]:not(.is-in)'));
    if (!targets.length) return undefined;

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px 40px 0px' }
    );

    const viewBottom = window.innerHeight + 40;
    const rafId = requestAnimationFrame(() => {
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < viewBottom) {
          el.classList.add('is-in');
        } else {
          observer.observe(el);
        }
      });
    });

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

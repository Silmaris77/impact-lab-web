'use client';

import { useEffect } from 'react';

export function SectionReveal() {
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches || !('IntersectionObserver' in window)) return;

    const show = (section: HTMLElement) => { section.dataset.revealState = 'visible'; };
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          show(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.01, rootMargin: '0px 0px -24px 0px' });

    for (const section of sections) {
      if (section.getBoundingClientRect().top < window.innerHeight) show(section);
      else {
        section.dataset.revealState = 'pending';
        observer.observe(section);
      }
    }
    const onFocus = (event: FocusEvent) => {
      const section = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-reveal]') : null;
      if (section) { show(section); observer.unobserve(section); }
    };
    const onMotionChange = () => {
      if (preference.matches) { sections.forEach(show); observer.disconnect(); }
    };
    document.addEventListener('focusin', onFocus);
    preference.addEventListener('change', onMotionChange);
    return () => {
      observer.disconnect();
      sections.forEach(section => { delete section.dataset.revealState; });
      document.removeEventListener('focusin', onFocus);
      preference.removeEventListener('change', onMotionChange);
    };
  }, []);
  return null;
}

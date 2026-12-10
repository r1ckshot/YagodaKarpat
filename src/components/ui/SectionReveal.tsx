'use client';

import { useLayoutEffect, useRef } from 'react';
import { THRESHOLD } from '@/lib/animations';

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

// One observer for every reveal on the page; each element is dropped after its first hit.
let observer: IntersectionObserver | null = null;

function getObserver() {
  observer ??= new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        (target as HTMLElement).dataset.shown = 'in';
        obs.unobserve(target);
      });
    },
    { threshold: THRESHOLD },
  );
  return observer;
}

/** Fade-up on first scroll into view. The motion itself is CSS: `.reveal` in globals.css. */
export default function SectionReveal({
  children,
  className = '',
  delay = 0,
  y = 24,
}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Already in the viewport on mount (e.g. after a locale switch): show it without animating.
    if (el.getBoundingClientRect().top < window.innerHeight) {
      el.dataset.shown = 'now';
      return;
    }

    const shared = getObserver();
    shared.observe(el);
    return () => shared.unobserve(el);
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ '--reveal-delay': `${delay}s`, '--reveal-y': `${y}px` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

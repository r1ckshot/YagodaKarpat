import { useState, useEffect, useRef } from 'react';

/**
 * Derives a flag from the scroll position, checked at most once per animation frame.
 * The component re-renders only when the flag flips, not on every scroll frame.
 * `select` must be stable (define it outside the component).
 */
export function useScrollPosition(select: (y: number, goingDown: boolean) => boolean): boolean {
  const [flag, setFlag] = useState(() => select(0, false));
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const readScroll = () => {
      const currentY = window.scrollY;
      setFlag(select(currentY, currentY > lastY.current));
      lastY.current = currentY;
    };

    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        readScroll();
        ticking.current = false;
      });
    };

    // Sync at once in case the page mounts already scrolled (locale switch). That is not a
    // scroll down, so the navbar stays visible.
    lastY.current = window.scrollY;
    readScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [select]);

  return flag;
}

// Shared animation constants — easings used across sections

import type { CSSProperties } from 'react';

/**
 * Timing for a CSS entrance element (class `yk-in`, see globals.css).
 * @param intro    delay (s) on the first visit in a tab, counted from page open (splash included)
 * @param enter    delay (s) on a refresh, when there is no splash
 * @param keyframes one of yk-fade, yk-fade-up, yk-pop, yk-wave, yk-draw
 */
export function entrance(
  intro: number,
  enter: number,
  keyframes = 'yk-fade-up',
  duration = 0.5,
): CSSProperties {
  return {
    '--yk-di': `${intro}s`,
    '--yk-de': `${enter}s`,
    '--yk-kf': keyframes,
    '--yk-dur': `${duration}s`,
  } as CSSProperties;
}

export const EASING: Record<string, [number, number, number, number]> = {
  standard: [0.4,  0,    0.2,  1],
  enter:    [0,    0,    0.2,  1],
  exit:     [0.4,  0,    1,    1],
  bounce:   [0.34, 1.56, 0.64, 1],
  smooth:   [0.25, 0.1,  0.25, 1],  // soft ease — for blur/wave reveals
};

export const THRESHOLD = 0.2;

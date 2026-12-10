/* eslint-disable @next/next/no-img-element -- logo layers are preloaded in <head> and must
   render straight from the static HTML (the entrance runs before hydration) */
import { entrance } from '@/lib/animations';

const DARK  = (pct: number) => `color-mix(in srgb, var(--color-dark) ${pct}%, transparent)`;
const CREAM = (pct: number) => `color-mix(in srgb, var(--color-cream) ${pct}%, transparent)`;

// Gradients instead of `filter: blur()` — same soft look, no per-frame blur cost over the video.
// Both layers are sized in % of the logo, so they look identical on phone and desktop.
const SCRIM_BG = `radial-gradient(closest-side, ${DARK(72)}, ${DARK(62)} 50%, ${DARK(30)} 78%, transparent)`;

// Gaussian-like falloff (stop alpha relative to the peak) — no visible oval edge
const GLOW_PEAK = 75;
const GLOW_CURVE: [number, number][] = [[1, 0], [0.93, 15], [0.78, 30], [0.56, 45], [0.34, 60], [0.16, 75], [0.05, 88]];
const GLOW_BG = `radial-gradient(closest-side, ${GLOW_CURVE
  .map(([a, pos]) => `${CREAM(Math.round(GLOW_PEAK * a))} ${pos}%`)
  .join(', ')}, transparent)`;

interface HeroLogoProps {
  className?: string;
  /** Dark scrim + cream glow behind "Blueberry": needed over the video, not on cream. */
  overVideo?: boolean;
  /** First visit: assemble at the screen centre, then fly into place (`.yk-fly` + flyScript). */
  fly?: boolean;
}

/** Full logo stack (mountains, berry, title, wave, "Blueberry") with its CSS entrance. */
export default function HeroLogo({ className = '', overVideo = false, fly = false }: HeroLogoProps) {
  return (
    <div
      className={`relative isolate flex-col items-center ${fly ? 'yk-fly' : ''} ${className}`}
      data-yk-fly={fly ? '' : undefined}
      // flyScript sets --yk-fly-y on this node before hydration
      suppressHydrationWarning={fly}
    >
      {overVideo && (
        <div
          aria-hidden="true"
          className="yk-in absolute -inset-x-[14%] -inset-y-[12%] -z-10 pointer-events-none"
          style={{ background: SCRIM_BG, ...entrance(2.9, 0, 'yk-fade', 0.6) }}
        />
      )}

      <img
        src="/images/logo/mountains-v1.webp"
        alt="" aria-hidden="true" width={527} height={225}
        className="yk-in w-[90%] h-auto"
        style={entrance(0.15, 0)}
      />
      <img
        src="/images/logo/blueberry-v1.webp"
        alt="Ягода Карпат" width={256} height={196}
        className="yk-in w-[35%] h-auto -mt-[7%]"
        style={{ ...entrance(0.6, 0.12, 'yk-pop', 0.55), '--yk-ease': 'cubic-bezier(0.34, 1.56, 0.64, 1)' } as React.CSSProperties}
      />
      <img
        src="/images/logo/title-v1.webp"
        alt="" aria-hidden="true" width={757} height={107}
        className="yk-in w-full h-auto mt-[1%]"
        style={entrance(1.0, 0.24)}
      />
      <img
        src="/images/logo/bottom-wave-v1.webp"
        alt="" aria-hidden="true" width={681} height={89}
        className="yk-in w-full h-auto"
        style={entrance(1.35, 0.34, 'yk-wave')}
      />

      {/* "Blueberry" text + soft cream glow so the navy script reads over the video */}
      <div className="relative -mt-[7%] w-full flex justify-center">
        {overVideo && (
          // Vertical insets in % of this row's height (= the "Blueberry" image), horizontal in % of the logo
          <div aria-hidden="true" className="yk-in absolute inset-x-[9%] -inset-y-[48%]"
            style={{ background: GLOW_BG, ...entrance(1.7, 0.44, 'yk-fade') }} />
        )}
        <img
          src="/images/logo/bottom-title-v1.webp"
          alt="" aria-hidden="true" width={937} height={366}
          className="yk-in relative w-[35%] h-auto"
          style={entrance(1.7, 0.44)}
        />
      </div>
    </div>
  );
}

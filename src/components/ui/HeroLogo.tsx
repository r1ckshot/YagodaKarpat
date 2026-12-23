/* eslint-disable @next/next/no-img-element -- logo layers are preloaded in <head> and must
   render straight from the static HTML (the entrance runs before hydration) */
import { entrance } from '@/lib/animations';

/** Full logo stack (mountains, berry, title, wave, "Blueberry") with its CSS entrance, for the splash. */
export default function HeroLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <img
        src="/images/logo/mountains-v2.svg"
        alt="" width={527} height={225}
        className="yk-in w-[90%] h-auto"
        style={entrance(0.15, 0)}
      />
      <img
        src="/images/logo/blueberry-v2.webp"
        alt="" width={448} height={343}
        className="yk-in w-[35%] h-auto -mt-[7%]"
        style={{ ...entrance(0.6, 0, 'yk-pop', 0.55), '--yk-ease': 'cubic-bezier(0.34, 1.56, 0.64, 1)' } as React.CSSProperties}
      />
      <img
        src="/images/logo/title-v2.svg"
        alt="" width={757} height={107}
        className="yk-in w-full h-auto mt-[1%]"
        style={entrance(1.0, 0)}
      />
      <img
        src="/images/logo/bottom-wave-v2.svg"
        alt="" width={681} height={89}
        className="yk-in w-full h-auto"
        style={entrance(1.35, 0, 'yk-wave')}
      />
      <img
        src="/images/logo/bottom-title-v3.svg"
        alt="" width={440} height={172}
        className="yk-in w-[35%] h-auto -mt-[7%]"
        style={entrance(1.7, 0)}
      />
    </div>
  );
}

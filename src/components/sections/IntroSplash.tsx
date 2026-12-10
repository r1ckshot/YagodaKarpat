import HeroLogo from '@/components/ui/HeroLogo';

/**
 * First-visit splash: a cream layer over the hero video, under the hero content.
 * The hero's own logo assembles on top of it, then the cream dissolves (CSS `.yk-cream`,
 * shown only under html.yk-intro). Phones in landscape hide the hero logo for lack of
 * height, so the splash carries a centred copy that dissolves together with the cream.
 */
export default function IntroSplash() {
  return (
    <div aria-hidden="true" className="yk-cream absolute inset-0 z-[5] bg-cream items-center justify-center">
      <HeroLogo className="hidden [@media_(orientation:landscape)_and_(max-width:932px)]:flex w-[min(26rem,85svh)]" />
    </div>
  );
}

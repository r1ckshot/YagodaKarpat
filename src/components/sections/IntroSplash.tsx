import HeroLogo from '@/components/ui/HeroLogo';

/**
 * First-visit splash: a cream layer over the hero video, under the hero content. The logo
 * assembles in the middle of the visible screen (svh; the layer itself fills lvh), then
 * dissolves together with the cream (CSS `.yk-cream`, shown only under html.yk-intro) and
 * leaves the video free. The name stays in the menu bar.
 */
export default function IntroSplash() {
  return (
    <div aria-hidden="true" className="yk-cream absolute inset-0 z-[5] bg-cream items-center justify-center pb-[calc(100lvh-100svh)]">
      <HeroLogo className="w-[min(clamp(18rem,13rem_+_25vw,26rem),85vw,85svh)]" />
    </div>
  );
}

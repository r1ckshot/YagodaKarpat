/** Frame of every section below the hero: at least one screen tall, and one distance from the section top to its
 *  heading on every screen size. The heading never moves; from md up the content under it is centred in the space
 *  that is left (`my-auto` in the sections). The md top padding also clears the 4rem menu bar. */
export const SECTION_FRAME =
  'min-h-[100svh] flex flex-col py-[clamp(4.5rem,10svh,6rem)] md:pt-[clamp(4.25rem,9svh,7rem)] md:pb-[clamp(2rem,5svh,4rem)] [@media_(orientation:landscape)_and_(max-height:480px)]:py-14';

/** Content width and side margins of the menu bar, hero, About and footer: the same edges as the other sections. */
export const PAGE_WIDTH = 'w-full max-w-6xl xl:max-w-7xl 2xl:max-w-[90rem] mx-auto';
export const PAGE_SIDES =
  'pl-[max(1.5rem,env(safe-area-inset-left,0px))] pr-[max(1.5rem,env(safe-area-inset-right,0px))] md:pl-[max(2.5rem,env(safe-area-inset-left,0px))] md:pr-[max(2.5rem,env(safe-area-inset-right,0px))]';

/** Keyboard focus ring of the controls on dark backgrounds. */
export const FOCUS_RING =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-4 focus-visible:ring-offset-dark';

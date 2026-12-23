// Entrance mode for the hero — decided once per document load, before first paint.
//
// `introScript` is inlined in <head> (app/layout.tsx) and puts one class on <html>:
//   yk-intro  first load in this tab: cream splash, the logo assembles in the middle,
//             then both dissolve and the hero text comes in
//   yk-enter  any later full load in this tab (refresh): quick entrance, no splash
//   (none)    reduced motion, blocked storage, or after a locale switch: static hero
//
// The animations themselves are plain CSS (globals.css: `.yk-in`, `.yk-cream`), so they
// run straight from the static HTML, without waiting for JS to load and hydrate.
// sessionStorage clears when the tab closes, so a new tab gets the splash again.

const INTRO_KEY = 'yk_splash_shown';
const INTRO_CLASSES = ['yk-intro', 'yk-enter'] as const;

export const introScript =
  `try{var d=document.documentElement;` +
  `if(!matchMedia('(prefers-reduced-motion: reduce)').matches){` +
  `if(sessionStorage.getItem('${INTRO_KEY}')==='1')d.classList.add('${INTRO_CLASSES[1]}');` +
  `else{sessionStorage.setItem('${INTRO_KEY}','1');d.classList.add('${INTRO_CLASSES[0]}')}}` +
  `}catch(e){}`;

/** Drops the entrance classes so a remounted hero (locale switch) renders static. */
export function clearIntro() {
  document.documentElement.classList.remove(...INTRO_CLASSES);
}

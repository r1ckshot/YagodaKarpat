// Entrance mode for the hero — decided once per document load, before first paint.
//
// `introScript` is inlined in <head> (app/layout.tsx) and puts one class on <html>:
//   yk-intro  first load in this tab: cream splash, the hero logo assembles in place,
//             then the cream dissolves and the hero text comes in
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

/**
 * Inlined right after the hero HTML ([locale]/page.tsx): on the first visit, measures how
 * far the hero logo sits from the screen centre and stores it as --yk-fly-y, so the CSS
 * intro can start the logo at the centre and fly it into place. Runs before first paint;
 * a hidden logo (phone landscape) has no height and is skipped.
 */
export const flyScript =
  `(function(){try{if(!document.documentElement.classList.contains('${INTRO_CLASSES[0]}'))return;` +
  `var l=document.querySelector('[data-yk-fly]');if(!l)return;var r=l.getBoundingClientRect();` +
  `if(r.height)l.style.setProperty('--yk-fly-y',Math.round(innerHeight/2-(r.top+r.height/2))+'px')` +
  `}catch(e){}})()`;

/** Drops the entrance classes so a remounted hero (locale switch) renders static. */
export function clearIntro() {
  document.documentElement.classList.remove(...INTRO_CLASSES);
}

'use client';

import { useCallback, useRef, useEffect, useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';
import { isSeasonOpen } from '@/config/season';
import { entrance } from '@/lib/animations';
import { PAGE_WIDTH, PAGE_SIDES } from '@/lib/layout';
import IntroSplash from '@/components/sections/IntroSplash';
import HeroLogo from '@/components/ui/HeroLogo';

const ACCENT_WORDS = new Set(['лохина', 'blueberries']);

// Mount only the video that matches the viewport — a CSS-hidden <video autoplay>
// still downloads in full, so keeping both in the DOM costs ~15 MB extra.
// Matches the md: breakpoint that shows/hides the wrapper divs below.
const LANDSCAPE_QUERY = '(min-width: 768px)';
const PORTRAIT_QUERY = '(max-width: 767.98px)';

// A CSS-hidden <img> still downloads too: each poster sits in a <picture> whose
// source swaps it for this 1x1 GIF where its wrapper is hidden.
const BLANK_IMAGE = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

// null on the server and during hydration — no video in SSR HTML, posters cover the gap
function useMediaQuery(query: string): boolean | null {
  const subscribe = useCallback((callback: () => void) => {
    const mq = window.matchMedia(query);
    mq.addEventListener('change', callback);
    return () => mq.removeEventListener('change', callback);
  }, [query]);
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => null);
}

// Touch devices (phone in landscape, tablets) and small windows get the 720p file
// (7 MB instead of 17 MB): the 1080p one stalled on a phone in landscape.
const LIGHT_VIDEO_QUERY = '(pointer: coarse), (max-width: 1279.98px)';

// Visitors who turned animations off in their system see the still poster instead of the video.
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const emptySubscribe = () => () => {};

function subscribeToLoad(callback: () => void) {
  window.addEventListener('load', callback);
  return () => window.removeEventListener('load', callback);
}

// The phone video (several MB) waits for the window load event so it does not compete
// with the page's own scripts and images on a slow connection; the poster covers the gap.
function usePageLoaded(): boolean {
  return useSyncExternalStore(subscribeToLoad, () => document.readyState === 'complete', () => false);
}

// Season status must be computed at view time, not baked into prerendered HTML —
// a statically generated page would otherwise show a stale badge after a month
// boundary until the next deploy (and mismatch on hydration). null until mounted.
function useSeasonOpen(): boolean | null {
  return useSyncExternalStore(emptySubscribe, () => isSeasonOpen(), () => null);
}

// Entrance timeline, seconds: [first visit (after the cream splash), refresh].
// The splash logo has its own timings in HeroLogo (assembled by ~2.25 s) and dissolves
// together with the cream at 2.5-3.9 s (globals.css).
const T = {
  tagline:   [3.0,  0.1 ],  // + per-word stagger below
  underline: [3.7,  0.7 ],
  subtitle:  [3.4,  0.35],
  badge:     [3.6,  0.45],
  cta:       [3.8,  0.55],
} as const;
const WORD_STAGGER = [0.06, 0.04] as const;

// First visit: seconds from first paint when the landscape video starts (cream dissolves 2.5-3.9 s).
const INTRO_VIDEO_START = 2.4;

// Landscape video, seconds: the camera stands still from here on and the big logo slides in from the right.
const LOGO_AT = 29.3;

// Matches the dark layer's duration-[1500ms] below.
const FADE_MS = 1500;

const BUTTON =
  'inline-flex items-center px-6 [@media_(max-width:380px)]:px-5 sm:px-8 py-3.5 rounded-full border font-body text-[1.0625rem] sm:text-lg font-semibold whitespace-nowrap transition-colors duration-200';

export default function HeroSection() {
  const t = useTranslations('hero');
  const tContact = useTranslations('contact');
  const words = t('tagline').split(' ');

  const portraitVideoRef   = useRef<HTMLVideoElement>(null);
  const landscapeVideoRef  = useRef<HTMLVideoElement>(null);
  const portraitPosterRef  = useRef<HTMLImageElement>(null);
  const landscapePosterRef = useRef<HTMLImageElement>(null);
  const fadeRef            = useRef<HTMLDivElement>(null);
  const sectionRef         = useRef<HTMLElement>(null);
  const restartTimer       = useRef<number | undefined>(undefined);
  const isLandscapeViewport = useMediaQuery(LANDSCAPE_QUERY);
  const motionAllowed = useMediaQuery(REDUCED_MOTION_QUERY) === false;
  const pageLoaded = usePageLoaded();
  const showPortraitVideo = motionAllowed && isLandscapeViewport === false && pageLoaded;
  const showLandscapeVideo = motionAllowed && isLandscapeViewport === true;
  const landscapeVideoSrc = useMediaQuery(LIGHT_VIDEO_QUERY)
    ? '/videos/hero-landscape-720p-v3.mp4'
    : '/videos/hero-landscape-v5.mp4';
  const seasonOpen = useSeasonOpen();

  // The landscape video plays once: over its still last shot the logo slides in (data-logo on the
  // section), on the last frame everything fades to dark, then the video restarts and the dark lifts.
  const showLogoNearEnd = () => {
    if ((landscapeVideoRef.current?.currentTime ?? 0) >= LOGO_AT) sectionRef.current?.setAttribute('data-logo', '');
  };

  const restartWithFade = () => {
    if (fadeRef.current) fadeRef.current.style.opacity = '1';
    restartTimer.current = window.setTimeout(() => {
      sectionRef.current?.removeAttribute('data-logo');
      const video = landscapeVideoRef.current;
      if (video) {
        video.currentTime = 0;
        video.play().catch(() => {});
      }
      if (fadeRef.current) fadeRef.current.style.opacity = '0';
    }, FADE_MS);
  };

  // Runs when the active video (un)mounts — restore posters hidden by a previous
  // video (crossing the md boundary swaps videos) and lift the dark layer, then nudge playback in case
  // autoPlay was blocked. onPlaying (not onPlay, which fires before any data has
  // arrived) hides the poster only once frames are actually rolling.
  useEffect(() => {
    if (portraitPosterRef.current)  portraitPosterRef.current.style.opacity  = '1';
    if (landscapePosterRef.current) landscapePosterRef.current.style.opacity = '1';
    if (fadeRef.current) fadeRef.current.style.opacity = '0';
    sectionRef.current?.removeAttribute('data-logo');
    portraitVideoRef.current?.play().catch(() => {});

    // Landscape video has no autoPlay: on the first visit it starts as the cream splash begins
    // to dissolve, so the opening shot is seen from its first frame (poster) instead of
    // already running behind the cream.
    const video = landscapeVideoRef.current;
    if (!video) return;
    const intro = document.documentElement.classList.contains('yk-intro');
    const delay = intro ? Math.max(0, INTRO_VIDEO_START * 1000 - performance.now()) : 0;
    const timer = setTimeout(() => { video.play().catch(() => {}); }, delay);
    return () => {
      clearTimeout(timer);
      clearTimeout(restartTimer.current);
    };
  }, [showLandscapeVideo, showPortraitVideo, landscapeVideoSrc]);

  return (
    // Two heights on purpose: the background fills the LARGE viewport (lvh, browser bars
    // hidden) so no strip of the next section shows; the content lives in the SMALL
    // viewport (svh, bars shown) so it is always visible. Neither changes while a mobile
    // address bar slides in and out, so nothing rescales or jumps on scroll.
    <section ref={sectionRef} id="hero" className="group/hero relative h-[100lvh] overflow-hidden">

      {/* Portrait video — mobile only */}
      <div className="absolute inset-0 block md:hidden">
        {showPortraitVideo && (
          <video
            ref={portraitVideoRef}
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay muted loop playsInline aria-hidden="true"
            onPlaying={() => { if (portraitPosterRef.current) portraitPosterRef.current.style.opacity = '0'; }}
          >
            <source src="/videos/hero-portrait-v1.mp4" />
          </video>
        )}
        <picture>
          <source media={LANDSCAPE_QUERY} srcSet={BLANK_IMAGE} />
          <img ref={portraitPosterRef} src="/images/hero-poster-portrait-v1.webp" alt="" aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
        </picture>
      </div>

      {/* Landscape video — tablet and desktop */}
      <div className="absolute inset-0 hidden md:block">
        {showLandscapeVideo && (
          <video
            key={landscapeVideoSrc}
            ref={landscapeVideoRef}
            className="absolute inset-0 w-full h-full object-cover"
            muted playsInline preload="auto" aria-hidden="true"
            onPlaying={() => { if (landscapePosterRef.current) landscapePosterRef.current.style.opacity = '0'; }}
            onTimeUpdate={showLogoNearEnd}
            onEnded={restartWithFade}
          >
            <source src={landscapeVideoSrc} />
          </video>
        )}
        <picture>
          <source media={PORTRAIT_QUERY} srcSet={BLANK_IMAGE} />
          <img ref={landscapePosterRef} src="/images/hero-poster-landscape-v4.webp" alt=""
            className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
        </picture>
        {/* Light mist from the right edge behind the logo; tall screens have no room for the logo */}
        <div aria-hidden="true"
          className="absolute inset-0 portrait:hidden opacity-0 group-data-logo/hero:opacity-100 group-data-logo/hero:transition-opacity duration-[1800ms] ease-in-out bg-linear-to-r from-transparent from-47% to-cream/85 to-72%" />
      </div>

      {/* Shade under the text only, the rest of the picture stays open: a strip under the menu bar, then the
          lower part (tall screens) or the lower left corner (wide screens) */}
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-dark/90 via-dark/55 via-9% to-transparent to-22%" />
      <div aria-hidden="true" className="absolute inset-0 landscape:hidden bg-linear-to-t from-dark/90 from-20% via-dark/60 via-45% to-transparent to-70%" />
      <div aria-hidden="true" className="absolute inset-0 portrait:hidden bg-[radial-gradient(ellipse_75%_95%_at_0%_100%,color-mix(in_srgb,var(--color-dark)_92%,transparent)_25%,color-mix(in_srgb,var(--color-dark)_60%,transparent)_60%,transparent)]" />
      {/* Phones held sideways: the text takes half of the picture, so the shade does too */}
      <div aria-hidden="true" className="absolute inset-0 hidden [@media_(orientation:landscape)_and_(max-height:480px)]:block bg-linear-to-r from-dark/70 via-dark/50 via-50% to-transparent to-85%" />

      {/* Logo over the end of the landscape video; it leaves at once, behind the dark layer */}
      <div aria-hidden="true"
        className="hidden md:landscape:block absolute right-[4%] top-1/2 w-[min(33vw,72svh)] [@media_(orientation:landscape)_and_(max-height:480px)]:top-[56%] -translate-y-1/2 translate-x-1/2 opacity-0 pointer-events-none group-data-logo/hero:translate-x-0 group-data-logo/hero:opacity-100 group-data-logo/hero:transition-[translate,opacity] duration-[2000ms] delay-300 ease-out">
        <HeroLogo />
      </div>

      {/* Lights-off between loops: fades in when the video ends, out after the restart */}
      <div ref={fadeRef} aria-hidden="true"
        className="hidden md:block absolute inset-0 bg-dark opacity-0 pointer-events-none transition-opacity duration-[1500ms] ease-in-out" />

      {/* First-visit cream splash — above the video, below the content */}
      <IntroSplash />

      {/* Visible area (svh) — above the cream splash */}
      <div className="relative z-10 h-[100svh] flex flex-col">

      {/* Text block in the lower left corner */}
      <div
        className={`${PAGE_WIDTH} ${PAGE_SIDES} flex-1 flex flex-col items-start justify-end pt-20 [@media_(orientation:landscape)_and_(max-height:480px)]:pt-16 pb-[clamp(1.5rem,8svh,6rem)]`}
      >

        {/* Tagline */}
        <h1 className="font-heading max-w-[11em] text-[clamp(2.375rem,1.3rem_+_2.9vw,4.5rem)] [@media_(max-width:380px)]:text-[2.125rem] [@media_(orientation:landscape)_and_(max-height:480px)]:text-[2.25rem] text-cream leading-tight mb-[clamp(0.5rem,1.5svh,1rem)]">
          {/* The space after each word takes no room (end of an inline-block): it is for copying, search and screen readers */}
          {words.map((word, i) => {
            const isAccent = ACCENT_WORDS.has(word.toLowerCase());
            const wordStyle = entrance(
              T.tagline[0] + i * WORD_STAGGER[0],
              T.tagline[1] + i * WORD_STAGGER[1],
              'yk-fade-up', 0.6,
            );
            return isAccent ? (
              <span key={i} className="yk-in inline-block mr-[0.3em] last:mr-0 relative" style={wordStyle}>
                {word}{' '}
                <svg
                  viewBox="0 0 100 18"
                  className="absolute left-0 bottom-[-14px] w-full h-[18px]"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  overflow="visible"
                >
                  {/* pathLength=1 + dasharray=1: the yk-draw keyframes slide the dash offset 1 -> 0 */}
                  <path
                    d="M 2,9 C 16,3 32,15 50,9 C 66,3 84,15 94,8 C 96,7 98,5, 99,4"
                    stroke="color-mix(in srgb, var(--color-blueberry) 85%, transparent)"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength={1}
                    strokeDasharray={1}
                    className="yk-in"
                    style={entrance(T.underline[0], T.underline[1], 'yk-draw', 0.9)}
                  />
                </svg>
              </span>
            ) : (
              <span key={i} className="yk-in inline-block mr-[0.3em] last:mr-0" style={wordStyle}>
                {word}{' '}
              </span>
            );
          })}
        </h1>

        {/* Subtitle */}
        <p
          className="yk-in font-body text-[clamp(1.25rem,1.1rem_+_0.9vw,1.75rem)] max-sm:text-[min(5.1vw,1.25rem)] text-cream/90 mb-[clamp(0.375rem,1svh,0.75rem)]"
          style={entrance(T.subtitle[0], T.subtitle[1])}
        >
          {t('subtitle')}
        </p>

        {/* Season status — min-h reserves the row so the badge appearing after mount causes no layout shift */}
        <div className="yk-in flex items-center gap-2.5 min-h-7 mb-[clamp(0.75rem,2.5svh,1.75rem)]" style={entrance(T.badge[0], T.badge[1])}>
          {seasonOpen !== null && (
            <>
              <span aria-hidden="true" className="relative flex size-2.5">
                {seasonOpen && <span className="animate-ping motion-reduce:animate-none absolute inline-flex size-full rounded-full opacity-75 bg-forest" />}
                <span className={`relative inline-flex rounded-full size-2.5 ${seasonOpen ? 'bg-forest' : 'bg-blueberry-light'}`} />
              </span>
              <span className="font-body text-[1.0625rem] sm:text-lg xl:text-xl text-cream/90">
                {seasonOpen ? t('seasonOpen') : t('seasonClosed')}
              </span>
            </>
          )}
        </div>

        {/* Buttons */}
        <div className="yk-in flex flex-wrap gap-3 sm:gap-3.5" style={entrance(T.cta[0], T.cta[1])}>
          <a href="#about" className={`${BUTTON} bg-cream border-cream text-dark hover:bg-cream/85`}>
            {t('cta')}
          </a>
          <a href="#contact" className={`${BUTTON} border-cream/55 text-cream hover:bg-cream/10 hover:border-cream`}>
            {tContact('title')}
          </a>
        </div>

      </div>

      </div>

    </section>
  );
}

'use client';

import { useRef, useEffect, useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';
import { ChevronDown } from 'lucide-react';
import { isSeasonOpen } from '@/config/season';
import { entrance } from '@/lib/animations';
import HeroLogo from '@/components/ui/HeroLogo';
import IntroSplash from '@/components/sections/IntroSplash';

const ACCENT_WORDS = new Set(['лохина', 'blueberries']);

// Mount only the video that matches the viewport — a CSS-hidden <video autoplay>
// still downloads in full, so keeping both in the DOM costs ~15 MB extra.
// Matches the md: breakpoint that shows/hides the wrapper divs below.
const LANDSCAPE_QUERY = '(min-width: 768px)';
const PORTRAIT_QUERY = '(max-width: 767.98px)';

// A CSS-hidden <img> still downloads too: each poster sits in a <picture> whose
// source swaps it for this 1x1 GIF where its wrapper is hidden.
const BLANK_IMAGE = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

function subscribeToViewport(callback: () => void) {
  const mq = window.matchMedia(LANDSCAPE_QUERY);
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

// null on the server and during hydration — no video in SSR HTML, posters cover the gap
function useIsLandscapeViewport(): boolean | null {
  return useSyncExternalStore(
    subscribeToViewport,
    () => window.matchMedia(LANDSCAPE_QUERY).matches,
    () => null,
  );
}

// Touch devices (phone in landscape, tablets) and small windows get the 720p file
// (8.9 MB instead of 21.8 MB): the 1080p one stalled on a phone in landscape.
const LIGHT_VIDEO_QUERY = '(pointer: coarse), (max-width: 1279.98px)';

function subscribeToLightVideo(callback: () => void) {
  const mq = window.matchMedia(LIGHT_VIDEO_QUERY);
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function useLandscapeVideoSrc(): string {
  const light = useSyncExternalStore(
    subscribeToLightVideo,
    () => window.matchMedia(LIGHT_VIDEO_QUERY).matches,
    () => false,
  );
  return light ? '/videos/hero-landscape-720p-v1.mp4' : '/videos/hero-landscape-v3.mp4';
}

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
// The logo layers have their own timings in HeroLogo (assembled by ~2.25 s, flight
// 2.35-3.1 s); the splash cream dissolves at 2.5-3.9 s (globals.css).
const T = {
  tagline:   [3.0,  0.3 ],  // + per-word stagger below
  underline: [3.7,  0.9 ],
  subtitle:  [3.4,  0.55],
  badge:     [3.6,  0.65],
  cta:       [3.8,  0.75],
  scroll:    [4.1,  1.0 ],
} as const;
const WORD_STAGGER = [0.06, 0.04] as const;

// First visit: seconds from first paint when the landscape video starts (cream dissolves 2.5-3.9 s).
const INTRO_VIDEO_START = 2.4;

// Matches the dark layer's duration-[1500ms] below.
const FADE_SECONDS = 1.5;

export default function HeroSection() {
  const t = useTranslations('hero');
  const words = t('tagline').split(' ');

  const portraitVideoRef   = useRef<HTMLVideoElement>(null);
  const landscapeVideoRef  = useRef<HTMLVideoElement>(null);
  const portraitPosterRef  = useRef<HTMLImageElement>(null);
  const landscapePosterRef = useRef<HTMLImageElement>(null);
  const fadeRef            = useRef<HTMLDivElement>(null);
  const isLandscapeViewport = useIsLandscapeViewport();
  const pageLoaded = usePageLoaded();
  const showPortraitVideo = isLandscapeViewport === false && pageLoaded;
  const landscapeVideoSrc = useLandscapeVideoSrc();
  const seasonOpen = useSeasonOpen();

  // The landscape video plays once. The dark layer fades in over its last FADE_SECONDS
  // (fully dark at the last frame), then the video restarts from 0 and the layer fades out.
  const fadeOutAtEnd = () => {
    const video = landscapeVideoRef.current;
    const fade = fadeRef.current;
    if (!video || !fade || !video.duration) return;
    if (video.duration - video.currentTime <= FADE_SECONDS) fade.style.opacity = '1';
  };

  const restartWithFade = () => {
    const video = landscapeVideoRef.current;
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
    if (fadeRef.current) fadeRef.current.style.opacity = '0';
  };

  // Runs when the active video (un)mounts — restore posters hidden by a previous
  // video (crossing the md boundary swaps videos), then nudge playback in case
  // autoPlay was blocked. onPlaying (not onPlay, which fires before any data has
  // arrived) hides the poster only once frames are actually rolling.
  useEffect(() => {
    if (portraitPosterRef.current)  portraitPosterRef.current.style.opacity  = '1';
    if (landscapePosterRef.current) landscapePosterRef.current.style.opacity = '1';
    portraitVideoRef.current?.play().catch(() => {});

    // Landscape video has no autoPlay: on the first visit it starts as the cream splash begins
    // to dissolve, so the opening shot is seen from its first frame (poster) instead of
    // already running behind the cream.
    const video = landscapeVideoRef.current;
    if (!video) return;
    const intro = document.documentElement.classList.contains('yk-intro');
    const delay = intro ? Math.max(0, INTRO_VIDEO_START * 1000 - performance.now()) : 0;
    const timer = setTimeout(() => { video.play().catch(() => {}); }, delay);
    return () => clearTimeout(timer);
  }, [isLandscapeViewport, showPortraitVideo, landscapeVideoSrc]);

  return (
    // Two heights on purpose: the background fills the LARGE viewport (lvh, browser bars
    // hidden) so no strip of the next section shows; the content lives in the SMALL
    // viewport (svh, bars shown) so it is always visible. Neither changes while a mobile
    // address bar slides in and out, so nothing rescales or jumps on scroll.
    <section id="hero" className="relative h-[100lvh] overflow-hidden">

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
        {isLandscapeViewport === true && (
          <video
            key={landscapeVideoSrc}
            ref={landscapeVideoRef}
            className="absolute inset-0 w-full h-full object-cover"
            muted playsInline preload="auto" aria-hidden="true"
            onPlaying={() => { if (landscapePosterRef.current) landscapePosterRef.current.style.opacity = '0'; }}
            onTimeUpdate={fadeOutAtEnd}
            onEnded={restartWithFade}
          >
            <source src={landscapeVideoSrc} />
          </video>
        )}
        <picture>
          <source media={PORTRAIT_QUERY} srcSet={BLANK_IMAGE} />
          <img ref={landscapePosterRef} src="/images/hero-poster-landscape-v3.webp" alt=""
            className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
        </picture>
        {/* Soft blueberry glow behind the text block so it stays readable over bright shots */}
        <div aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_40%_32%_at_50%_64%,color-mix(in_srgb,var(--color-blueberry)_40%,transparent),transparent)]" />
        {/* Lights-off between loops: fades in when the video ends, out after the restart */}
        <div ref={fadeRef} aria-hidden="true"
          className="absolute inset-0 bg-dark opacity-0 pointer-events-none transition-opacity duration-[1500ms] ease-in-out" />
      </div>

      {/* Gradient overlay — shared */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/40 to-dark/85" />
      {/* Extra overlay — mobile portrait only, slightly darker */}
      <div className="absolute inset-0 bg-dark/25 md:hidden" />

      {/* First-visit cream splash — above the video, below the content */}
      <IntroSplash />

      {/* Visible area (svh) — above the cream splash */}
      <div className="relative z-10 h-[100svh] flex flex-col">

      {/* Navbar spacer — small phones portrait (<640px) and all phones in landscape (<1024px) */}
      <div className="flex-none h-16 sm:h-0 [@media_(orientation:landscape)_and_(max-width:1023px)]:h-16" aria-hidden="true" />

      {/* Main content — fills available height, centres children */}
      <div
        className="relative flex-1 flex flex-col items-center justify-center text-center w-full max-w-5xl mx-auto"
        style={{
          paddingLeft:  'max(1.5rem, env(safe-area-inset-left, 0px))',
          paddingRight: 'max(1.5rem, env(safe-area-inset-right, 0px))',
        }}
      >

        {/* Logo — fluid width capped by both vw and svh so it never overflows short viewports.
            On the first visit it assembles at the screen centre over the cream splash, then flies here. */}
        <HeroLogo
          overVideo
          fly
          className="flex w-[clamp(18rem,13rem_+_25vw,26rem)] max-w-[min(85vw,50svh)] [@media_(min-height:680px)]:max-w-[85vw] mb-[clamp(0.5rem,1.5svh,1.25rem)] [@media_(orientation:landscape)_and_(max-width:932px)]:hidden"
        />

        {/* Tagline */}
        <h1 className="font-heading text-[clamp(2.375rem,1.775rem_+_2.475vw,3.75rem)] [@media_(max-width:380px)]:text-[1.625rem] text-cream leading-tight mb-[clamp(0.375rem,1svh,0.75rem)] lg:whitespace-nowrap">
          {words.map((word, i) => {
            const isAccent = ACCENT_WORDS.has(word.toLowerCase());
            const wordStyle = entrance(
              T.tagline[0] + i * WORD_STAGGER[0],
              T.tagline[1] + i * WORD_STAGGER[1],
              'yk-fade-up', 0.6,
            );
            return isAccent ? (
              <span key={i} className="yk-in inline-block mr-[0.3em] last:mr-0 relative" style={wordStyle}>
                {word}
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
                {word}
              </span>
            );
          })}
        </h1>

        {/* Subtitle */}
        <p
          className="yk-in font-body text-[clamp(1.25rem,1.1rem_+_0.9vw,1.75rem)] text-cream/80 mb-[clamp(0.375rem,1svh,0.75rem)]"
          style={entrance(T.subtitle[0], T.subtitle[1])}
        >
          {t('subtitle')}
        </p>

        {/* Season status — min-h reserves the row so the badge appearing after mount causes no layout shift */}
        <div className="yk-in flex items-center gap-2.5 min-h-7 mb-[clamp(0.75rem,2.5svh,1.75rem)]" style={entrance(T.badge[0], T.badge[1])}>
          {seasonOpen !== null && (
            <>
              <span className="relative flex h-3.5 w-3.5">
                <span className={`animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full opacity-75 ${seasonOpen ? 'bg-forest' : 'bg-berry'}`} />
                <span className={`relative inline-flex rounded-full h-3.5 w-3.5 ${seasonOpen ? 'bg-forest' : 'bg-berry'}`} />
              </span>
              <span className="font-body text-base sm:text-lg xl:text-xl text-cream/80 tracking-wide">
                {seasonOpen ? t('seasonOpen') : t('seasonClosed')}
              </span>
            </>
          )}
        </div>

        {/* CTA */}
        <div className="yk-in relative" style={entrance(T.cta[0], T.cta[1])}>
          <span className="absolute inset-0 rounded-full bg-forest-deep animate-cta-pulse motion-reduce:hidden" />
          <a
            href="#about"
            className="relative inline-flex items-center gap-2 px-8 py-3.5 bg-forest-deep text-cream font-body font-semibold rounded-full hover:bg-forest/80 transition-colors duration-200"
          >
            {t('cta')}
          </a>
        </div>

      </div>

      {/* Scroll indicator — absolute so it never pushes content up */}
      <a
        href="#about"
        className="yk-in absolute bottom-[clamp(1rem,2svh,2rem)] left-0 right-0 z-10 flex justify-center [@media_(max-height:720px)]:hidden"
        style={entrance(T.scroll[0], T.scroll[1], 'yk-fade')}
        aria-label="Scroll down"
      >
        <div className="animate-bounce motion-reduce:animate-none">
          <ChevronDown className="text-cream/40 hover:text-cream/70 transition-colors duration-200" size={28} />
        </div>
      </a>

      </div>

    </section>
  );
}

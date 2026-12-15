'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { m, AnimatePresence } from 'framer-motion';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { entrance } from '@/lib/animations';
import LanguageSwitcher from '../ui/LanguageSwitcher';

const NAV_LINKS = [
  { key: 'about',     href: '#about' },
  { key: 'varieties', href: '#varieties' },
  { key: 'process',   href: '#process' },
  { key: 'gallery',   href: '#gallery' },
  { key: 'contact',   href: '#contact' },
] as const;

const isNearTop = (y: number) => y < 50;
const isScrollingDown = (y: number, goingDown: boolean) => goingDown && !isNearTop(y);

export default function Navbar() {
  const t = useTranslations('nav');
  const isAtTop = useScrollPosition(isNearTop);
  const scrollingDown = useScrollPosition(isScrollingDown);
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isHidden = scrollingDown && !menuOpen;

  return (
    <header
      // Fades in with the hero entrance (after the splash on a first visit)
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)', ...entrance(3.1, 0.1, 'yk-fade') }}
      className={`yk-in fixed top-0 left-0 right-0 z-50 transition-transform duration-200 ${
        isHidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div
        className={`h-16 transition-colors duration-200 border-b ${
          isAtTop && !menuOpen
            ? 'bg-transparent border-transparent'
            : 'bg-dark/95 border-cream/10'
        }`}
      >
        <div
          className="max-w-6xl mx-auto h-full flex items-center justify-between"
          style={{
            paddingLeft:  'max(1rem, env(safe-area-inset-left, 0px))',
            paddingRight: 'max(1rem, env(safe-area-inset-right, 0px))',
          }}
        >

          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 sm:gap-3.5 shrink-0">
            <Image src="/images/logo/blueberry-v1.webp" alt="" width={256} height={196} className="h-9 w-auto" />
            <Image src="/images/logo/title-v1.webp" alt="Ягода Карпат" width={757} height={107} className="h-7 w-auto" />
          </a>

          {/* Desktop: nav + language + mountains */}
          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map(({ key, href }) => (
              <a
                key={key}
                href={href}
                className="text-white/70 hover:text-white text-base font-body transition-colors duration-200"
              >
                {t(key)}
              </a>
            ))}
            <div className="w-px h-4 bg-white/20 shrink-0" />
            <LanguageSwitcher />
          </div>

          <Image
            src="/images/logo/mountains-v1.webp"
            alt="" width={527} height={225}
            className="hidden lg:block h-9 w-auto opacity-75 shrink-0"
          />

          {/* Tablet/mobile: mountains + burger */}
          <div className="flex lg:hidden items-center gap-3 shrink-0">
            <Image
              src="/images/logo/mountains-v1.webp"
              alt="" width={527} height={225}
              className="hidden sm:block h-8 w-auto opacity-75"
            />
            <button
              className="text-white/70 hover:text-white transition-colors duration-200"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                <m.span
                  key={menuOpen ? 'close' : 'open'}
                  initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                  transition={{ duration: 0.15 }}
                  className="flex"
                >
                  {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </m.span>
              </AnimatePresence>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile/tablet dropdown — includes language switcher */}
      <AnimatePresence>
        {menuOpen && (
          <m.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.2, ease: [0, 0, 0.2, 1] }}
            className="lg:hidden bg-dark/95 border-b border-cream/10 overflow-y-auto max-h-[calc(100dvh-4rem)]"
            style={{
              paddingLeft:  'env(safe-area-inset-left, 0px)',
              paddingRight: 'env(safe-area-inset-right, 0px)',
            }}
          >
            {/* Landscape short (≤380px): locale row + 2-column nav grid */}
            <nav className="hidden [@media_(orientation:landscape)_and_(max-height:380px)]:block px-6 py-3">
              <div className="flex flex-col">
                {/* Language — left cell only, right stays empty (no underline on right) */}
                <div className="grid grid-cols-2 gap-x-4">
                  <div className="border-b border-white/10 py-2">
                    <LanguageSwitcher variant="full" />
                  </div>
                  <div />
                </div>
                {/* Nav rows — each cell has its own border-b, gap creates visual break */}
                {Array.from({ length: Math.ceil(NAV_LINKS.length / 2) }, (_, rowIdx) => (
                  <div key={rowIdx} className="grid grid-cols-2 gap-x-4">
                    {NAV_LINKS.slice(rowIdx * 2, rowIdx * 2 + 2).map(({ key, href }) => (
                      <a
                        key={key}
                        href={href}
                        className="text-white/70 hover:text-white text-base font-body transition-colors duration-200 py-2.5 border-b border-white/10"
                        onClick={() => setMenuOpen(false)}
                      >
                        {t(key)}
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </nav>

            {/* Regular layout — portrait and tall landscape */}
            <nav className="[@media_(orientation:landscape)_and_(max-height:380px)]:hidden flex flex-col px-6 py-3">
              {/* Language first: easy to find, one tap */}
              <m.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className="pt-1.5 pb-2.5"
              >
                <LanguageSwitcher variant="full" />
              </m.div>
              {NAV_LINKS.map(({ key, href }, i) => (
                <m.a
                  key={key}
                  href={href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (i + 1) * 0.05, duration: 0.2 }}
                  className="text-white/70 hover:text-white text-base font-body transition-colors duration-200 py-3 border-b border-white/5"
                  onClick={() => setMenuOpen(false)}
                >
                  {t(key)}
                </m.a>
              ))}
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}

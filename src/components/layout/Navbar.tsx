'use client';

import { useState, useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { m, AnimatePresence } from 'framer-motion';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { entrance } from '@/lib/animations';
import { PAGE_WIDTH, PAGE_SIDES } from '@/lib/layout';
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
  const burgerRef = useRef<HTMLButtonElement>(null);

  // Close menu when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // The open menu covers the whole screen: the page behind it must not scroll or take the keyboard focus.
  // Escape closes the menu.
  useEffect(() => {
    if (!menuOpen) return;
    const behind = document.querySelectorAll<HTMLElement>('header ~ *');
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      burgerRef.current?.focus();
    };
    document.documentElement.style.overflow = 'hidden';
    behind.forEach(el => { el.inert = true; });
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      behind.forEach(el => { el.inert = false; });
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const isHidden = scrollingDown && !menuOpen;

  return (
    <header
      // Fades in with the hero entrance (after the splash on a first visit)
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)', ...entrance(3.1, 0.1, 'yk-fade') }}
      className={`yk-in fixed top-0 left-0 right-0 z-50 transition-transform duration-200 has-[:focus-visible]:translate-y-0 ${
        isHidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div
        className={`h-16 transition-colors duration-200 border-b ${
          menuOpen
            ? 'bg-transparent border-cream/15'
            : isAtTop
              ? 'bg-transparent border-transparent'
              : 'bg-dark/95 border-cream/10'
        }`}
      >
        <div className={`${PAGE_WIDTH} ${PAGE_SIDES} h-full flex items-center justify-between`}>

          {/* Logo */}
          <a href="#hero" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 sm:gap-3.5 shrink-0">
            <Image src="/images/logo/blueberry-v2.webp" alt="" width={448} height={343} className="h-9 w-auto" />
            <Image src="/images/logo/title-v2.svg" alt="Ягода Карпат" width={757} height={107} className="h-7 w-auto" />
          </a>

          {/* Desktop: nav + language */}
          <div className="hidden lg:flex items-center gap-7 xl:gap-8">
            {NAV_LINKS.map(({ key, href }) => (
              <a
                key={key}
                href={href}
                className="text-cream/90 hover:text-cream text-base font-body transition-colors duration-200"
              >
                {t(key)}
              </a>
            ))}
            <LanguageSwitcher />
          </div>

          {/* Tablet/mobile: burger, 44 px touch area with the icon on the page margin */}
          <button
            ref={burgerRef}
            className="lg:hidden size-11 -mr-2.5 flex items-center justify-center text-cream/90 hover:text-cream transition-colors duration-200"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={t('menu')}
            aria-expanded={menuOpen}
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
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
              </m.span>
            </AnimatePresence>
          </button>

        </div>
      </div>

      {/* Mobile/tablet menu: full screen, behind the bar. Absolute, not fixed: the header's transform would
          make `fixed` relative to the header anyway. */}
      <AnimatePresence>
        {menuOpen && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0, 0, 0.2, 1] }}
            className="lg:hidden absolute inset-x-0 top-0 -z-10 h-[100dvh] bg-dark overflow-y-auto overscroll-contain"
            style={{ paddingTop: 'calc(4rem + env(safe-area-inset-top, 0px))' }}
          >
            {/* Phones held sideways are too short for one column: two columns, smaller text */}
            <nav
              className={`${PAGE_SIDES} min-h-full flex flex-col pt-5 pb-[max(2rem,env(safe-area-inset-bottom,0px))] [@media_(orientation:landscape)_and_(max-height:480px)]:pt-1 [@media_(orientation:landscape)_and_(max-height:480px)]:pb-4`}
            >
              <div className="[@media_(orientation:landscape)_and_(max-height:480px)]:grid grid-cols-2 gap-x-8">
                {NAV_LINKS.map(({ key, href }, i) => (
                  <m.a
                    key={key}
                    href={href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.2 }}
                    className="block font-heading text-[2.125rem] leading-tight text-cream py-4 border-b border-cream/15 [@media_(orientation:landscape)_and_(max-height:480px)]:text-2xl [@media_(orientation:landscape)_and_(max-height:480px)]:py-3"
                    onClick={() => setMenuOpen(false)}
                  >
                    {t(key)}
                  </m.a>
                ))}
              </div>
              <div className="mt-auto pt-6 [@media_(orientation:landscape)_and_(max-height:480px)]:pt-4">
                <LanguageSwitcher variant="full" />
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}

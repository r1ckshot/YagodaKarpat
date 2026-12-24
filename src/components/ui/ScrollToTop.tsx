'use client';

import { m, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ArrowUp } from 'lucide-react';
import { useScrollPosition } from '@/hooks/useScrollPosition';

const SHOW_AFTER_PX = 400;
// The footer at the page end: the button would cover its text there
const PAGE_END_PX = 140;

// Only while scrolling up: on phones the button would otherwise cover the text being read
const isWanted = (y: number, goingDown: boolean) =>
  !goingDown && y > SHOW_AFTER_PX && y + window.innerHeight < document.documentElement.scrollHeight - PAGE_END_PX;

export default function ScrollToTop() {
  const t = useTranslations('nav');
  const visible = useScrollPosition(isWanted);

  // Smooth through `scroll-behavior` in globals.css
  const scrollToTop = () => window.scrollTo({ top: 0 });

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.3, ease: [0.33, 1, 0.68, 1] }}
          onClick={scrollToTop}
          aria-label={t('toTop')}
          className="fixed z-40 size-12 rounded-full border border-cream/40 bg-dark/60 text-cream flex items-center justify-center hover:bg-dark/85 transition-colors duration-200"
          style={{
            bottom: 'max(1rem, env(safe-area-inset-bottom, 0px))',
            right:  'max(1rem, env(safe-area-inset-right, 0px))',
          }}
        >
          <ArrowUp size={20} strokeWidth={2.5} />
        </m.button>
      )}
    </AnimatePresence>
  );
}

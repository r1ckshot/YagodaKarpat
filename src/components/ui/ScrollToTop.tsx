'use client';

import { m, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useScrollPosition } from '@/hooks/useScrollPosition';

const SHOW_AFTER_PX = 400;
const isPastThreshold = (y: number) => y > SHOW_AFTER_PX;

export default function ScrollToTop() {
  const visible = useScrollPosition(isPastThreshold);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.3, ease: [0.33, 1, 0.68, 1] }}
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed z-50 w-11 h-11 md:w-12 md:h-12 lg:w-13 lg:h-13 rounded-full bg-forest text-white flex items-center justify-center shadow-lg hover:bg-forest/80 transition-colors duration-200"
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

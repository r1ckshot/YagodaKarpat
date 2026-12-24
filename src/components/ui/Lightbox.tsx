'use client';

import { useEffect, useEffectEvent, useLayoutEffect, useRef } from 'react';
import { m, useIsPresent } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { X } from 'lucide-react';
import ArrowButton from '@/components/ui/ArrowButton';
import { EASING } from '@/lib/animations';

interface LightboxProps {
  onClose: () => void;
  children: React.ReactNode;
  /** Remounts the animated content wrapper — Gallery keys this by photo index so each photo fades in fresh. */
  contentKey?: string | number;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

/** Full-screen photo overlay — dark backdrop, close button, optional prev/next nav arrows.
 *  A native modal <dialog>: the browser keeps the focus inside, closes on Escape and makes the page behind inert. */
export default function Lightbox({
  onClose,
  children,
  contentKey,
  onPrev,
  onNext,
  hasPrev = true,
  hasNext = true,
}: LightboxProps) {
  const t = useTranslations('gallery');
  const tLightbox = useTranslations('lightbox');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isPresent = useIsPresent(); // false while the closing fade runs

  // Layout effect: its clean-up runs while the dialog is still in the page, so close() can give the focus back
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const root = document.documentElement;
    dialog?.showModal();
    root.style.overflow = 'hidden';
    root.style.scrollbarGutter = 'stable'; // keeps the scrollbar's place: the page behind does not shift
    return () => {
      root.style.overflow = '';
      root.style.scrollbarGutter = '';
      dialog?.close();
    };
  }, []);

  // On window, not on the dialog: an arrow button that disappears at the first / last photo takes the focus with it
  const onArrowKey = useEffectEvent((e: KeyboardEvent) => {
    if (!isPresent) return;
    if (e.key === 'ArrowLeft'  && hasPrev) onPrev?.();
    if (e.key === 'ArrowRight' && hasNext) onNext?.();
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => onArrowKey(e);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <m.dialog
      ref={dialogRef}
      aria-label={tLightbox('label')}
      onCancel={e => { e.preventDefault(); onClose(); }} // Escape: close through the state, with the fade
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[200] w-full h-full max-w-none max-h-none backdrop:bg-transparent bg-dark/92 flex items-center justify-center p-4 cursor-zoom-out"
      onClick={onClose}
    >
      <button onClick={onClose}
        className="absolute top-4 right-4 text-cream/70 hover:text-cream
                   transition-colors duration-200 z-10"
        aria-label={tLightbox('close')}
      >
        <X size={32} />
      </button>

      <m.div
        key={contentKey}
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1,    opacity: 1 }}
        transition={{ duration: 0.2, ease: EASING.enter }}
        onClick={e => e.stopPropagation()}
      >
        {children}
      </m.div>

      {onPrev && hasPrev && (
        <ArrowButton direction="prev" label={t('prev')} onClick={e => { e.stopPropagation(); onPrev(); }}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10" />
      )}
      {onNext && hasNext && (
        <ArrowButton direction="next" label={t('next')} onClick={e => { e.stopPropagation(); onNext(); }}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10" />
      )}
    </m.dialog>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { AnimatePresence } from 'framer-motion';

import ArrowButton from '@/components/ui/ArrowButton';
import SectionReveal from '@/components/ui/SectionReveal';
import SectionHeader from '@/components/ui/SectionHeader';
import Lightbox from '@/components/ui/Lightbox';
import LightboxImage from '@/components/ui/LightboxImage';
import { BODY_TEXT } from '@/lib/typography';
import { LIGHTBOX_SIZES, prefetchImages } from '@/lib/prefetchImages';

import bloomImg   from '../../../public/images/gallery/blueberry-blooming.webp';
import berriesImg from '../../../public/images/gallery/ripe-berries.webp';
import harvestImg from '../../../public/images/gallery/harvest-hand.webp';
import helpersImg from '../../../public/images/gallery/kid-gathering.webp';
import autumnImg  from '../../../public/images/gallery/blueberry-autumn.webp';

const PHOTOS = [
  { key: 'bloom',   image: bloomImg },
  { key: 'berries', image: berriesImg },
  { key: 'harvest', image: harvestImg },
  { key: 'helpers', image: helpersImg },
  { key: 'autumn',  image: autumnImg },
] as const;

const SOURCES = PHOTOS.map(p => p.image);
const LAST = PHOTOS.length - 1;

// `sizes` of the strip photos, shared with the prefetch below
const STRIP_SIZES = '(max-width: 767px) 76vw, 42vh';

// How far the strip can scroll. Photo i is centred at i / LAST of this range.
const scrollRange = (el: HTMLOListElement) => el.scrollWidth - el.clientWidth;

// Dark section. One native scroll-snap strip for all sizes: the active photo always stands in the middle of the
// screen, above its dot, and the neighbours show on its sides. The strip's side padding is what lets the first and
// the last photo reach the middle. Dots on all sizes, arrows on both sides of them on md+.
export default function GallerySection() {
  const t = useTranslations('gallery');
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);

  // One screen before the gallery: fetch the strip photos and the full-screen versions
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      prefetchImages(SOURCES, STRIP_SIZES);
      prefetchImages(SOURCES, LIGHTBOX_SIZES);
    }, { rootMargin: '100% 0px' });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const syncStrip = () => {
    const el = listRef.current;
    if (!el) return;
    setActive(Math.round((el.scrollLeft / scrollRange(el)) * LAST));
  };

  // Fires once on observe, then on every resize
  useEffect(() => {
    const observer = new ResizeObserver(syncStrip);
    if (listRef.current) observer.observe(listRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setOpen(Math.min(LAST, open + 1));
      if (e.key === 'ArrowLeft')  setOpen(Math.max(0, open - 1));
      if (e.key === 'Escape')     setOpen(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const goTo = (i: number) => {
    const el = listRef.current;
    if (el) el.scrollTo({ left: (i / LAST) * scrollRange(el), behavior: 'smooth' });
  };

  const ring = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-4 focus-visible:ring-offset-dark';

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative bg-dark min-h-[100svh] flex flex-col justify-center py-[clamp(4.5rem,11svh,8rem)] md:py-[clamp(2.5rem,6svh,4.5rem)] [@media_(orientation:landscape)_and_(max-height:480px)]:py-14"
    >
      <div className="w-full px-6 md:px-10 mb-[clamp(1.75rem,4svh,2.5rem)] md:mb-[clamp(1.25rem,3.5svh,2.5rem)]">
        <SectionHeader
          motif="gallery"
          eyebrow={t('title')}
          title={t('subtitle')}
          titleColor="cream"
          titleClassName="max-sm:text-[clamp(1.75rem,7.6vw,2.25rem)] max-sm:max-w-none lg:max-w-none lg:whitespace-nowrap lg:text-[clamp(2.5rem,min(3.6vw,7svh),4rem)]"
        />
      </div>

      <SectionReveal delay={0.15}>
        {/* py-2: room for the focus ring, which the scroller would clip */}
        <ol
          ref={listRef}
          onScroll={syncStrip}
          className="relative flex gap-4 md:gap-6 py-2 -my-2 px-[12%] md:[--photo-h:clamp(14rem,min(54svh,70vw),44rem)] md:px-[calc(50%_-_var(--photo-h)*0.375)] overflow-x-auto snap-x snap-mandatory overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PHOTOS.map(({ key, image }, i) => (
            <li key={key} className="shrink-0 w-full md:w-auto snap-center">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`${t('openPhoto')}: ${t(`photos.${key}`)}`}
                className={`group relative block w-full md:w-auto aspect-[3/4] md:h-(--photo-h) overflow-hidden rounded-3xl cursor-zoom-in ${ring}`}
              >
                <Image
                  src={image}
                  alt={t(`photos.${key}`)}
                  fill
                  placeholder="blur"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  sizes={STRIP_SIZES}
                />
              </button>
              {/* contain: a long caption wraps instead of widening the photo's column */}
              <p className={`${BODY_TEXT} [contain:inline-size] text-cream/90 text-center mt-[clamp(0.5rem,1.5svh,1rem)]`}>
                {t(`photos.${key}`)}
              </p>
            </li>
          ))}
        </ol>
      </SectionReveal>

      <div className="flex justify-center items-center gap-5 mt-5 md:mt-[clamp(1rem,2.5svh,2rem)]">
        <ArrowButton direction="prev" label={t('prev')} onClick={() => goTo(active - 1)} disabled={active === 0} className="max-md:hidden" />
        <div role="group" aria-label={t('choose')} className="flex gap-1">
          {PHOTOS.map(({ key }, i) => (
            <button
              key={key}
              type="button"
              onClick={() => goTo(i)}
              aria-label={t(`photos.${key}`)}
              aria-pressed={i === active}
              className={`p-2 rounded-full ${ring}`}
            >
              <span className={`block h-2 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-cream' : 'w-2 bg-cream/35'}`} />
            </button>
          ))}
        </div>
        <ArrowButton direction="next" label={t('next')} onClick={() => goTo(active + 1)} disabled={active === LAST} className="max-md:hidden" />
      </div>

      <AnimatePresence>
        {open !== null && (
          <Lightbox
            onClose={() => setOpen(null)}
            contentKey={open}
            onPrev={() => setOpen(open - 1)}
            onNext={() => setOpen(open + 1)}
            hasPrev={open > 0}
            hasNext={open < LAST}
          >
            <LightboxImage src={PHOTOS[open].image} alt={t(`photos.${PHOTOS[open].key}`)} />
          </Lightbox>
        )}
      </AnimatePresence>
    </section>
  );
}

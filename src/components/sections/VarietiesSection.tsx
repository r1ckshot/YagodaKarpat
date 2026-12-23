'use client';

import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { AnimatePresence } from 'framer-motion';
import { PiArrowLeftLight, PiArrowRightLight, PiArrowsOutSimpleLight } from 'react-icons/pi';

import SectionReveal from '@/components/ui/SectionReveal';
import SectionHeader from '@/components/ui/SectionHeader';
import Lightbox from '@/components/ui/Lightbox';
import LightboxImage from '@/components/ui/LightboxImage';
import { BODY_TEXT, ITEM_TITLE } from '@/lib/typography';

import dukeImg     from '../../../public/images/varieties/duke.webp';
import chandlerImg from '../../../public/images/varieties/chandler.webp';
import elliottImg  from '../../../public/images/varieties/elliott.webp';

// `month` is the harvest month number, shown as a decorative numeral next to the month name.
const VARIETIES = [
  { key: 'duke',     image: dukeImg,     month: '07' },
  { key: 'chandler', image: chandlerImg, month: '08' },
  { key: 'elliott',  image: elliottImg,  month: '09' },
] as const;

// Dark section (sections alternate cream / dark). Layouts, one markup for all:
// - below md (phones, incl. narrow landscape phones): a native swipe carousel (CSS scroll-snap), the next photo peeks
//   in from the right, dots below; scrolling updates the active dot;
// - md+ (tablets, wide landscape phones, desktop): a carousel, one variety per slide, photo left and text right.
//   All slides share one grid cell, so the tallest one sets the height and switching never shifts the page;
//   hidden slides are `invisible` (out of the tab order and the accessibility tree).
//   Switching is a calm fade in place: the old slide fades out, then the new one fades in (no sideways motion).
export default function VarietiesSection() {
  const t = useTranslations('varieties');
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);

  const listRef = useRef<HTMLOListElement>(null);

  const count = VARIETIES.length;
  const go = (step: number) => setActive((active + step + count) % count);

  // Phone carousel: slide distance = offset between the first two slides (width + gap).
  const slideStep = (el: HTMLOListElement) =>
    (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
  const onSwipe = (e: React.UIEvent<HTMLOListElement>) => {
    const el = e.currentTarget;
    if (el.scrollWidth <= el.clientWidth) return; // md+: not a scroller
    setActive(Math.min(count - 1, Math.round(el.scrollLeft / slideStep(el))));
  };
  const swipeTo = (i: number) => {
    const el = listRef.current;
    if (el) el.scrollTo({ left: i * slideStep(el), behavior: 'smooth' });
  };

  const ring = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-4 focus-visible:ring-offset-dark';
  const arrowClass = `size-12 shrink-0 rounded-full border border-cream/40 text-cream flex items-center justify-center transition-colors duration-200 hover:bg-cream hover:text-dark ${ring}`;

  return (
    <section
      id="varieties"
      className="relative bg-dark min-h-[100svh] flex flex-col justify-center py-[clamp(4.5rem,11svh,8rem)] md:py-[clamp(2.5rem,6svh,4.5rem)] [@media_(orientation:landscape)_and_(max-height:480px)]:py-14"
    >
      <div className="w-full max-w-6xl xl:max-w-7xl 2xl:max-w-[90rem] mx-auto px-6 md:px-10">
        <div className="mb-[clamp(1.75rem,4svh,2.5rem)] md:mb-[clamp(1.25rem,3.5svh,2.5rem)]">
          <SectionHeader
            motif="varieties"
            eyebrow={t('title')}
            title={t('subtitle')}
            align="center"
            titleColor="cream"
            titleClassName="max-sm:text-[clamp(1.75rem,7.6vw,2.25rem)] max-sm:max-w-none lg:max-w-none lg:whitespace-nowrap lg:text-[clamp(2.5rem,min(3.6vw,7svh),4rem)]"
          />
        </div>

        {/* One reveal for the whole list: per-slide reveals would keep the peeking phone slide hidden */}
        <SectionReveal delay={0.15}>
        <ol
          ref={listRef}
          onScroll={onSwipe}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory overscroll-x-contain -mx-6 px-6 scroll-px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:gap-0 md:overflow-visible md:snap-none md:mx-0 md:px-0"
        >
          {VARIETIES.map(({ key, image, month }, i) => {
            const shown = i === active;
            return (
              <li
                key={key}
                className={`shrink-0 w-[86%] snap-start md:w-auto md:col-start-1 md:row-start-1 md:transition-[opacity,visibility] md:ease-in-out motion-reduce:transition-none ${shown ? 'md:opacity-100 md:visible md:duration-500 md:delay-200' : 'md:opacity-0 md:invisible md:duration-300 md:delay-0'}`}
              >
                {/* md+: the photo keeps the portrait 4:5 shape of the source files (barely cropped), its height sets
                    the slide; the text column has one fixed width for every slide, so the photo + text pair is
                    centred on the screen and does not shift when switching */}
                <article className="grid gap-6 md:w-fit md:mx-auto md:grid-cols-[auto_minmax(0,26rem)] md:items-center md:gap-10 lg:gap-14 xl:gap-16 [@media_(orientation:landscape)_and_(max-height:480px)]:gap-8">
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    aria-label={`${t('openPhoto')}: ${t(`${key}.name`)}`}
                    className={`group relative block w-full overflow-hidden rounded-3xl cursor-zoom-in aspect-square md:aspect-[4/5] md:w-auto md:h-[clamp(16rem,min(58svh,55vw),46rem)] [@media_(orientation:landscape)_and_(max-height:480px)]:h-[72svh] ${ring}`}
                  >
                    <Image
                      src={image}
                      alt={t(`${key}.name`)}
                      fill
                      placeholder="blur"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      sizes="(max-width: 767px) 86vw, 40vw"
                    />
                    {/* Zoom hint: tells that the photo opens full size */}
                    <span aria-hidden="true" className="absolute bottom-3 right-3 size-10 rounded-full bg-cream/90 text-blueberry flex items-center justify-center shadow-md transition-colors duration-200 group-hover:bg-blueberry group-hover:text-cream">
                      <PiArrowsOutSimpleLight size={22} />
                    </span>
                  </button>

                  <div>
                    <div className="flex items-baseline gap-3">
                      <span aria-hidden="true" className="font-heading italic font-normal text-[clamp(2rem,min(1.2rem_+_1.8vw,5.5svh),3rem)] leading-none text-cream/45">
                        {month}
                      </span>
                      <span className="font-body text-sm sm:text-base uppercase tracking-[0.3em] font-semibold text-blueberry-light">
                        {t(`${key}.period`)}
                      </span>
                    </div>
                    <h3 className={`${ITEM_TITLE} text-blueberry-light mt-[clamp(0.5rem,1.5svh,1rem)] mb-[clamp(0.75rem,2svh,1.25rem)]`}>
                      {t(`${key}.name`)}
                    </h3>
                    <p className={`${BODY_TEXT} text-cream/90`}>
                      {t(`${key}.description`)}
                    </p>
                    <p className={`${BODY_TEXT} text-cream/90 mt-[clamp(0.5rem,1.5svh,1rem)]`}>
                      {t(`${key}.details`)}
                    </p>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
        </SectionReveal>

        {/* Phone dots: show where you are and jump to a variety */}
        <div role="group" aria-label={t('choose')} className="flex md:hidden justify-center gap-1 mt-5">
          {VARIETIES.map(({ key }, i) => (
            <button
              key={key}
              type="button"
              onClick={() => swipeTo(i)}
              aria-label={t(`${key}.name`)}
              aria-pressed={i === active}
              className={`p-2 rounded-full ${ring}`}
            >
              <span className={`block h-2 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-cream' : 'w-2 bg-cream/35'}`} />
            </button>
          ))}
        </div>

        {/* Carousel controls (md+): arrows loop around, names jump to a variety */}
        <div className="hidden md:flex justify-center items-center gap-6 lg:gap-8 mt-[clamp(1.25rem,3.5svh,2.5rem)]">
          <button type="button" onClick={() => go(-1)} aria-label={t('prev')} className={arrowClass}>
            <PiArrowLeftLight size={22} />
          </button>
          <div role="group" aria-label={t('choose')} className="flex items-center gap-6 lg:gap-8">
            {VARIETIES.map(({ key }, i) => (
              <button
                key={key}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                className={`font-body text-sm lg:text-base uppercase tracking-[0.25em] font-semibold pb-1 border-b transition-colors duration-200 ${ring} ${i === active ? 'text-cream border-cream' : 'text-cream/50 border-transparent hover:text-cream/80'}`}
              >
                {t(`${key}.name`)}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go(1)} aria-label={t('next')} className={arrowClass}>
            <PiArrowRightLight size={22} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <Lightbox
            onClose={() => setOpen(null)}
            contentKey={open}
            onPrev={() => setOpen(open - 1)}
            onNext={() => setOpen(open + 1)}
            hasPrev={open > 0}
            hasNext={open < count - 1}
          >
            <LightboxImage src={VARIETIES[open].image} alt={t(`${VARIETIES[open].key}.name`)} />
          </Lightbox>
        )}
      </AnimatePresence>
    </section>
  );
}

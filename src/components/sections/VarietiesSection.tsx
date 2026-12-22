'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { AnimatePresence } from 'framer-motion';
import { PiArrowsOutSimpleLight } from 'react-icons/pi';

import SectionReveal from '@/components/ui/SectionReveal';
import SectionHeader from '@/components/ui/SectionHeader';
import Lightbox from '@/components/ui/Lightbox';
import LightboxImage from '@/components/ui/LightboxImage';

import dukeImg     from '../../../public/images/varieties/duke.webp';
import chandlerImg from '../../../public/images/varieties/chandler.webp';
import elliottImg  from '../../../public/images/varieties/elliott.webp';

// `month` is the harvest month number, shown as a decorative numeral next to the month name.
const VARIETIES = [
  { key: 'duke',     image: dukeImg,     month: '07' },
  { key: 'chandler', image: chandlerImg, month: '08' },
  { key: 'elliott',  image: elliottImg,  month: '09' },
] as const;

// Layouts:
// - phone portrait: one stacked card per variety (the page scrolls);
// - md+ (tablet, desktop): three columns that fit one screen;
// - landscape phones (height <= 480px, any width): photo and text side by side, one row per variety.
export default function VarietiesSection() {
  const t = useTranslations('varieties');
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="varieties"
      className="relative bg-cream py-[clamp(4.5rem,11svh,8rem)] md:min-h-[100svh] md:flex md:flex-col md:justify-center md:py-[clamp(3rem,7svh,5rem)] [@media_(orientation:landscape)_and_(max-height:480px)]:min-h-0 [@media_(orientation:landscape)_and_(max-height:480px)]:py-14"
    >
      <div className="w-full max-w-6xl xl:max-w-7xl 2xl:max-w-[90rem] mx-auto px-6 md:px-10">
        <div className="mb-[clamp(2.75rem,7svh,4.5rem)] md:mb-[clamp(1.75rem,4.5svh,3rem)]">
          <SectionHeader eyebrow={t('title')} title={t('subtitle')} align="start" />
        </div>

        <ol className="grid gap-[clamp(3.5rem,9svh,5rem)] md:grid-cols-3 md:gap-8 lg:gap-10 [@media_(orientation:landscape)_and_(max-height:480px)]:grid-cols-1 [@media_(orientation:landscape)_and_(max-height:480px)]:gap-12">
          {VARIETIES.map(({ key, image, month }, i) => (
            <li key={key}>
              <SectionReveal delay={0.15 + i * 0.12}>
                <article className="grid gap-6 md:gap-5 [@media_(orientation:landscape)_and_(max-height:480px)]:grid-cols-[42fr_58fr] [@media_(orientation:landscape)_and_(max-height:480px)]:items-center [@media_(orientation:landscape)_and_(max-height:480px)]:gap-8">
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    aria-label="Відкрити фото"
                    className="group relative block w-full overflow-hidden rounded-3xl cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-blueberry aspect-[4/3] md:aspect-auto md:h-[clamp(11rem,22svh,20rem)] 2xl:h-[clamp(14rem,24svh,24rem)] [@media_(orientation:landscape)_and_(max-height:480px)]:aspect-[4/3] [@media_(orientation:landscape)_and_(max-height:480px)]:h-auto">
                    <Image
                      src={image}
                      alt={t(`${key}.name`)}
                      fill
                      placeholder="blur"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    {/* Zoom hint: tells that the photo opens full size */}
                    <span aria-hidden="true" className="absolute bottom-3 right-3 size-10 rounded-full bg-cream/90 text-blueberry flex items-center justify-center shadow-md transition-colors duration-200 group-hover:bg-blueberry group-hover:text-cream">
                      <PiArrowsOutSimpleLight size={22} />
                    </span>
                  </button>

                  <div>
                    <div className="flex items-baseline gap-3">
                      <span aria-hidden="true" className="font-heading italic font-normal text-[clamp(2.75rem,1.75rem_+_2.6vw,3.5rem)] leading-none text-blueberry/80 md:text-[clamp(2.25rem,min(1.5rem_+_1.8vw,6svh),3.25rem)]">
                        {month}
                      </span>
                      <span className="font-body text-sm sm:text-base uppercase tracking-[0.3em] font-semibold text-blueberry">
                        {t(`${key}.period`)}
                      </span>
                    </div>
                    <h3 className="font-heading font-normal text-[clamp(2.25rem,1.7rem_+_2.4vw,3rem)] md:text-[clamp(2rem,min(1.3rem_+_1.6vw,6svh),2.75rem)] leading-[1.05] text-navy mt-[clamp(0.75rem,2svh,1.25rem)] mb-[clamp(0.625rem,1.6svh,1rem)]">
                      {t(`${key}.name`)}
                    </h3>
                    <p className="font-heading font-normal text-[clamp(1.375rem,1.2rem_+_0.8vw,1.625rem)] md:text-[clamp(1.375rem,min(1rem_+_0.9vw,2.9svh),1.75rem)] 2xl:text-[clamp(1.75rem,3svh,2.125rem)] leading-[1.3] text-dark text-pretty">
                      {t(`${key}.description`)}
                    </p>
                  </div>
                </article>
              </SectionReveal>
            </li>
          ))}
        </ol>
      </div>

      <AnimatePresence>
        {open !== null && (
          <Lightbox
            onClose={() => setOpen(null)}
            contentKey={open}
            onPrev={() => setOpen(open - 1)}
            onNext={() => setOpen(open + 1)}
            hasPrev={open > 0}
            hasNext={open < VARIETIES.length - 1}
          >
            <LightboxImage src={VARIETIES[open].image} alt={t(`${VARIETIES[open].key}.name`)} />
          </Lightbox>
        )}
      </AnimatePresence>
    </section>
  );
}

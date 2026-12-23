'use client';

import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useInView, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import SectionReveal from '@/components/ui/SectionReveal';
import beginningImg from '../../../public/images/sections/beginning.webp';
import SectionHeader from '@/components/ui/SectionHeader';
import Lightbox from '@/components/ui/Lightbox';
import LightboxImage from '@/components/ui/LightboxImage';
import Highlight from '@/components/ui/Highlight';
import { BODY_TEXT } from '@/lib/typography';
import { SECTION_FRAME, PAGE_WIDTH, PAGE_SIDES } from '@/lib/layout';

export default function AboutSection() {
  const t = useTranslations();
  // Underlines start when the text itself is well on screen, not when the tall section appears.
  const textRef = useRef(null);
  const inView = useInView(textRef, { once: true, margin: '0px 0px -20% 0px' });
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <section
      id="about"
      className={`relative bg-cream ${SECTION_FRAME}`}
    >

      <div className={`${PAGE_WIDTH} ${PAGE_SIDES}`}>
        <div className="grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-16 items-start">

          {/* ── Text column ── */}
          <div>

            <SectionHeader
              motif="about"
              eyebrow={t('about.title')}
              title={t('about.subtitle')}
              align="start"
              titleMarginClassName="mb-[clamp(1.5rem,4svh,2.5rem)]"
            />

            {/* Paragraph 1 */}
            <SectionReveal delay={0.3} className="mb-[clamp(1rem,2.5svh,1.75rem)]">
              {/* Typographic curly quotes in the text's own serif, size and colour: the two paragraphs read as one quote */}
              <p ref={textRef} className={`${BODY_TEXT} text-dark`}>
                &ldquo;{t('about.description1')}
                <Highlight inView={inView} className="text-dark/90 font-medium" delay={0.8}>
                  {t('about.descriptionHighlight')}
                </Highlight>
                {t('about.description2')}
              </p>
            </SectionReveal>

            {/* Paragraph 2 */}
            <SectionReveal delay={0.4}>
              <p className={`${BODY_TEXT} text-dark`}>
                {t('about.description3')}
                <Highlight inView={inView} as="strong" delay={1.5}>
                  {t('about.description3Help')}
                </Highlight>
                &rdquo;
              </p>
            </SectionReveal>

          </div>

          {/* ── Photo column ── */}
          <SectionReveal delay={0.35}>
            <button
              onClick={() => setLightboxOpen(true)}
              className="group block w-full rounded-3xl overflow-hidden cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-blueberry"
              aria-label={t('about.photoCaption')}
            >
              <Image
                src={beginningImg}
                alt={t('about.photoCaption')}
                placeholder="blur"
                className="w-full h-auto aspect-square md:aspect-[16/9] lg:aspect-auto lg:h-[clamp(18rem,74svh,50rem)] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </button>
            <p className="mt-4 text-center font-body text-[1.0625rem] text-dark/70 italic">
              {t('about.photoCaption')}
            </p>
          </SectionReveal>

        </div>
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightboxOpen && (
          <Lightbox onClose={() => setLightboxOpen(false)}>
            <LightboxImage src={beginningImg} alt="" />
          </Lightbox>
        )}
      </AnimatePresence>
    </section>
  );
}

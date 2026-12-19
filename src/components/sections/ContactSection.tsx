'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { PiPhoneLight, PiMapPinLight, PiInstagramLogoLight, PiTiktokLogoLight } from 'react-icons/pi';
import { AnimatePresence, useInView } from 'framer-motion';

import SectionReveal from '@/components/ui/SectionReveal';
import SectionHeader from '@/components/ui/SectionHeader';
import Lightbox from '@/components/ui/Lightbox';
import LightboxImage from '@/components/ui/LightboxImage';
import Highlight from '@/components/ui/Highlight';
import storksImg from '../../../public/images/sections/contact-storks.webp';

const PHONES = [
  { display: '098 804 07 63', tel: '+380988040763' },
  { display: '099 200 10 89', tel: '+380992001089' },
  { display: '067 673 33 00', tel: '+380676733300' },
];

const BUTTON_BASE =
  'flex items-center justify-center gap-3 min-h-14 w-full px-6 rounded-sm border border-blueberry ' +
  'text-blueberry font-body text-xl font-semibold tracking-wide ' +
  'transition-colors duration-200 hover:bg-blueberry hover:text-cream ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blueberry';

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-heading font-normal text-2xl text-dark leading-tight pb-3 mb-5 border-b border-blueberry/20">
      {children}
    </h3>
  );
}

export default function ContactSection() {
  const t = useTranslations('contact');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section ref={sectionRef} id="contact" className="relative bg-cream overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-6 py-[clamp(5rem,12svh,9rem)]">

        <div className="flex flex-col items-start mb-[clamp(2rem,5svh,3.5rem)]">
          <SectionHeader eyebrow={t('title')} title={t('subtitle')} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left: invite text + photo */}
          <div className="flex flex-col gap-10">
            <SectionReveal delay={0.25}>
              <p className="font-body text-xl lg:text-[1.375rem] text-dark/85 leading-relaxed text-pretty">
                {t('inviteStart')}{' '}
                <Highlight inView={inView} color="blueberry">
                  {t('invitePhrase')}
                </Highlight>
                .
              </p>
            </SectionReveal>

            <SectionReveal delay={0.3}>
              <button
                onClick={() => setLightboxOpen(true)}
                className="group relative block w-full rounded-sm overflow-hidden cursor-zoom-in
                           focus:outline-none focus-visible:ring-2 focus-visible:ring-blueberry"
                aria-label="Відкрити фото"
              >
                <Image
                  src={storksImg}
                  alt="Запрошуємо — Прикарпаття чекає на вас"
                  width={640} height={480}
                  placeholder="blur"
                  className="w-full h-auto object-cover"
                  sizes="(min-width: 1100px) 520px, (min-width: 1024px) 45vw, 100vw"
                />
              </button>
            </SectionReveal>
          </div>

          {/* Right: phones, social, location */}
          <SectionReveal delay={0.4}>
            <div className="flex flex-col gap-12">

              <div>
                <GroupLabel>{t('phone')}</GroupLabel>
                <div className="flex flex-col gap-3">
                  {PHONES.map(({ display, tel }) => (
                    <a key={tel} href={`tel:${tel}`} className={BUTTON_BASE}>
                      <PiPhoneLight size={24} aria-hidden="true" />
                      <span>{display}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <GroupLabel>{t('social')}</GroupLabel>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="https://www.instagram.com/jagoda_karpat/" target="_blank" rel="noopener noreferrer" className={BUTTON_BASE}>
                    <PiInstagramLogoLight size={24} aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                  <a href="https://www.tiktok.com/@agrorik" target="_blank" rel="noopener noreferrer" className={BUTTON_BASE}>
                    <PiTiktokLogoLight size={24} aria-hidden="true" />
                    <span>TikTok</span>
                  </a>
                </div>
              </div>

              <div>
                <GroupLabel>{t('location')}</GroupLabel>
                <div className="flex items-start gap-3">
                  <PiMapPinLight size={28} className="text-blueberry shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="font-body text-xl text-dark/85 leading-snug">
                    {t('locationLine1')}<br />{t('locationLine2')}
                  </p>
                </div>
              </div>

            </div>
          </SectionReveal>
        </div>
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <Lightbox onClose={() => setLightboxOpen(false)}>
            <LightboxImage src={storksImg} alt="Запрошуємо — Прикарпаття чекає на вас" />
          </Lightbox>
        )}
      </AnimatePresence>
    </section>
  );
}

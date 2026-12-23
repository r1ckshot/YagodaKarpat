'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { PiPhoneLight, PiMapPinLight, PiInstagramLogoLight, PiTiktokLogoLight, PiArrowUpRightLight, PiArrowsOutSimpleLight } from 'react-icons/pi';
import { AnimatePresence } from 'framer-motion';

import SectionReveal from '@/components/ui/SectionReveal';
import SectionHeader from '@/components/ui/SectionHeader';
import Lightbox from '@/components/ui/Lightbox';
import LightboxImage from '@/components/ui/LightboxImage';
import storksImg from '../../../public/images/sections/contact-storks.webp';
import { BODY_TEXT } from '@/lib/typography';
import { SECTION_FRAME } from '@/lib/layout';

const PHONES = [
  { display: '098 804 07 63', tel: '+380988040763' },
  { display: '099 200 10 89', tel: '+380992001089' },
  { display: '067 673 33 00', tel: '+380676733300' },
];

const SOCIAL = [
  { label: 'Instagram', href: 'https://www.instagram.com/jagoda_karpat/', Icon: PiInstagramLogoLight },
  { label: 'TikTok',    href: 'https://www.tiktok.com/@agrorik',          Icon: PiTiktokLogoLight },
];

const LABEL = 'font-body text-sm sm:text-base uppercase tracking-[0.3em] font-semibold text-blueberry';
const PHOTO_ALT = 'Запрошуємо — Прикарпаття чекає на вас';

export default function ContactSection() {
  const t = useTranslations('contact');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <section id="contact" className={`relative bg-cream ${SECTION_FRAME} border-t border-dark/10`}>
      <div className="flex-1 flex flex-col w-full max-w-6xl xl:max-w-7xl 2xl:max-w-[90rem] mx-auto px-6 md:px-10">
        <div className="mb-[clamp(2.5rem,7svh,5rem)] md:mb-[clamp(1.25rem,3.5svh,2.5rem)]">
          <SectionHeader motif="contact" eyebrow={t('title')} title={t('subtitle')} align="start" />
        </div>

        <div className="grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-16 items-start md:my-auto">
          <div>
            {/* Invite as a large serif lead */}
            <SectionReveal>
              <p className={`${BODY_TEXT} text-dark`}>
                {t('inviteStart')}{' '}
                <em className="text-blueberry">{t('invitePhrase')}.</em>
              </p>
            </SectionReveal>

            {/* Call buttons: stacked on phones, two per row at lg (narrow column), in a row where there is room */}
            <SectionReveal delay={0.15}>
              <p className={`${LABEL} mt-[clamp(2.5rem,6svh,3.5rem)] lg:mt-[clamp(2rem,5svh,3.5rem)] mb-4`}>{t('phone')}</p>
              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                {PHONES.map(({ display, tel }) => (
                  <a
                    key={tel}
                    href={`tel:${tel}`}
                    className="flex items-center justify-center gap-2.5 min-h-16 px-4 rounded-full bg-blueberry text-cream font-body text-[1.1875rem] font-semibold tracking-wide whitespace-nowrap shadow-[0_10px_24px_-12px_rgba(58,89,140,0.7)] transition-colors duration-200 hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blueberry"
                  >
                    <PiPhoneLight size={24} aria-hidden="true" />
                    {display}
                  </a>
                ))}
              </div>
            </SectionReveal>

            {/* Social links as full-width rows + location */}
            <SectionReveal delay={0.25}>
              <div className="mt-[clamp(2.5rem,6svh,3.5rem)] lg:mt-[clamp(2rem,5svh,3.5rem)] grid gap-8 sm:grid-cols-[2fr_3fr]">
                <div>
                  <p className={`${LABEL} mb-3`}>{t('social')}</p>
                  <ul className="flex flex-col">
                    {SOCIAL.map(({ label, href, Icon }) => (
                      <li key={label}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-3 min-h-14 font-body text-xl text-dark border-b border-dark/15 hover:text-blueberry transition-colors duration-200"
                        >
                          <Icon size={26} aria-hidden="true" className="text-blueberry" />
                          <span className="flex-1">{label}</span>
                          <PiArrowUpRightLight size={20} aria-hidden="true" className="text-dark/55 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className={`${LABEL} mb-3`}>{t('location')}</p>
                  {/* Same row shape as the social links, so both columns line up */}
                  <p className="flex items-center gap-3 min-h-14 font-body text-xl text-dark border-b border-dark/15">
                    <PiMapPinLight size={26} aria-hidden="true" className="text-blueberry shrink-0" />
                    <span>{t('locationLine1')} {t('locationLine2')}</span>
                  </p>
                </div>
              </div>
            </SectionReveal>
          </div>

          <SectionReveal delay={0.2}>
            <button
              onClick={() => setLightboxOpen(true)}
              className="group relative block w-full overflow-hidden rounded-3xl cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-blueberry"
              aria-label="Відкрити фото"
            >
              <Image
                src={storksImg}
                alt={PHOTO_ALT}
                width={640} height={480}
                placeholder="blur"
                className="w-full h-auto aspect-[16/9] lg:aspect-auto lg:h-[clamp(18rem,60svh,40rem)] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <span aria-hidden="true" className="absolute bottom-3 right-3 size-10 rounded-full bg-cream/90 text-blueberry flex items-center justify-center shadow-md transition-colors duration-200 group-hover:bg-blueberry group-hover:text-cream">
                <PiArrowsOutSimpleLight size={22} />
              </span>
            </button>
          </SectionReveal>
        </div>
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <Lightbox onClose={() => setLightboxOpen(false)}>
            <LightboxImage src={storksImg} alt={PHOTO_ALT} />
          </Lightbox>
        )}
      </AnimatePresence>
    </section>
  );
}

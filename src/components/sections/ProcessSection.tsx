'use client';

import { useRef } from 'react';
import { useTranslations } from 'next-intl';
import { m, useInView } from 'framer-motion';

import { FeedingIcon, HarvestIcon, PlantingIcon, SoilIcon, WateringIcon } from '@/components/ui/LineArt';
import SectionHeader from '@/components/ui/SectionHeader';
import { EASING } from '@/lib/animations';
import { BODY_TEXT, ITEM_TITLE } from '@/lib/typography';
import { SECTION_SPACE } from '@/lib/layout';

type StepIcon = typeof SoilIcon;

const STEPS: { key: string; Icon: StepIcon }[] = [
  { key: 'soil',     Icon: SoilIcon     },
  { key: 'planting', Icon: PlantingIcon },
  { key: 'care',     Icon: WateringIcon },
  { key: 'feeding',  Icon: FeedingIcon  },
  { key: 'harvest',  Icon: HarvestIcon  },
];

interface StepData {
  key:         string;
  Icon:        StepIcon;
  title:       string;
  description: string;
}

// ── Laptop + desktop (lg+): five circles on a drawn W wave, text under each circle ─
// Animation: circle[i] → path[i] → circle[i+1] → ... The next circle starts every STEP; the run ends at ~3.55 s.
const BASE_DELAY  = 0.2;
const STEP        = 0.7;
const DUR         = 0.45;
const circleDelay = (i: number) => BASE_DELAY + i * STEP;
const pathDelay   = (i: number) => circleDelay(i) + 0.3;

// Wave height (top circle centre → bottom circle centre): follows the screen height so the section fits one screen.
const WAVE = 'clamp(5rem, 15svh, 10.5rem)';

// One segment between two neighbouring columns: down (0, 2) or up (1, 3).
const SEGMENTS = [0, 1, 2, 3].map((i) => (i % 2 ? 'M 0,100 C 100,100 100,0 200,0' : 'M 0,0 C 100,0 100,100 200,100'));

function WaveTimeline({ steps }: { steps: StepData[] }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div ref={ref} className="relative">

      {/* top-10 = radius of the circles, so the wave runs through their centres. Revealed left to right with a clip:
          pathLength is wrong on a stretched SVG with a non-scaling stroke (the line stops short of the circle). */}
      {SEGMENTS.map((d, i) => (
        <m.svg
          key={i}
          className="absolute top-10 w-1/5 overflow-visible pointer-events-none"
          style={{ height: WAVE, left: `${10 + i * 20}%` }}
          viewBox="0 0 200 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          initial={{ clipPath: 'inset(-2px 100% -2px 0px)' }}
          animate={inView ? { clipPath: 'inset(-2px 0% -2px 0px)' } : {}}
          transition={{ duration: DUR, delay: pathDelay(i), ease: EASING.enter }}
        >
          <path
            d={d}
            fill="none"
            stroke="color-mix(in srgb, var(--color-forest) 40%, transparent)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </m.svg>
      ))}

      <ol className="relative grid grid-cols-5">
        {steps.map((step, i) => (
          <li
            key={step.key}
            className="flex flex-col items-center px-1 xl:px-2"
            style={i % 2 ? { paddingTop: WAVE } : undefined}
          >
            <m.div
              className="size-20 rounded-full bg-cream border-2 border-forest/45 flex items-center justify-center flex-none"
              style={{ boxShadow: '0 2px 14px color-mix(in srgb, var(--color-forest) 13%, transparent)' }}
              initial={{ opacity: 0, scale: 0.55 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: DUR, delay: circleDelay(i), ease: EASING.bounce }}
            >
              <step.Icon className="size-12 text-forest" />
            </m.div>
            <m.div
              className="mt-3 text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: DUR, delay: circleDelay(i) + 0.1, ease: EASING.enter }}
            >
              <span aria-hidden="true" className="block font-heading text-2xl text-forest/45 leading-none mb-1">
                0{i + 1}
              </span>
              <h3 className={`${ITEM_TITLE} text-blueberry mb-2`}>
                {step.title}
              </h3>
              <p className={`${BODY_TEXT} text-dark`}>
                {step.description}
              </p>
            </m.div>
          </li>
        ))}
      </ol>
    </div>
  );
}

// ── Mobile step: per-item scroll reveal, threshold 0.3 ───────────────────────
function MobileStep({ step, index, isLast }: { step: StepData; index: number; isLast: boolean }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div ref={ref} className="flex gap-5 items-stretch">

      {/* Left: circle + connector — no mt to avoid white gap at scaleY:0 */}
      <div className="flex flex-col items-center flex-none w-14">
        <m.div
          className="size-14 rounded-full bg-cream border-2 border-forest/40 flex items-center justify-center flex-none"
          style={{ boxShadow: '0 2px 8px color-mix(in srgb, var(--color-forest) 10%, transparent)' }}
          initial={{ opacity: 0, scale: 0.55 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.55, ease: EASING.bounce }}
        >
          <step.Icon className="size-9 text-forest" />
        </m.div>

        {!isLast && (
          <m.div
            className="flex-1 w-px bg-forest/25"
            style={{ minHeight: '2.5rem' }}
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={inView ? { clipPath: 'inset(0 0 0% 0)' } : {}}
            transition={{ duration: 0.7, delay: 0.35, ease: EASING.enter }}
          />
        )}
      </div>

      {/* Right: content */}
      <m.div
        className={['flex-1 pt-1', !isLast ? 'pb-10' : ''].join(' ')}
        initial={{ opacity: 0, x: 14 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.45, delay: 0.12, ease: EASING.enter }}
      >
        {/* text-2xl on mobile — decorative but not overwhelming */}
        <span className="font-heading text-2xl text-forest/35 mb-1 block leading-none">
          0{index + 1}
        </span>
        <h3 className={`${ITEM_TITLE} text-blueberry mb-2`}>
          {step.title}
        </h3>
        <p className={`${BODY_TEXT} text-dark`}>
          {step.description}
        </p>
      </m.div>

    </div>
  );
}

// ── Phones + tablets (<lg): vertical timeline ─────────────────────────────────
function MobileTimeline({ steps }: { steps: StepData[] }) {
  return (
    <div className="flex flex-col">
      {steps.map((step, i) => (
        <MobileStep
          key={step.key}
          step={step}
          index={i}
          isLast={i === steps.length - 1}
        />
      ))}
    </div>
  );
}

// ── Section ────────────────────────────────────────────────────────────────────
export default function ProcessSection() {
  const t = useTranslations('process');

  const steps: StepData[] = STEPS.map(({ key, Icon }) => ({
    key,
    Icon,
    title:       t(`steps.${key}.title`),
    description: t(`steps.${key}.description`),
  }));

  return (
    <section
      id="process"
      className={`relative bg-cream overflow-hidden min-h-[100svh] flex flex-col justify-center ${SECTION_SPACE} md:py-[clamp(4rem,8svh,7rem)] lg:py-[clamp(2.5rem,6svh,4.5rem)]`}
    >
      <div className="relative w-full max-w-6xl xl:max-w-7xl 2xl:max-w-[90rem] mx-auto px-6 lg:px-3 xl:px-10">

        {/* Laptop + desktop (lg+): centred header, wave of steps */}
        <div className="hidden lg:block">
          <div className="mb-[clamp(1.5rem,5svh,3.5rem)]">
            <SectionHeader motif="process" eyebrow={t('title')} title={t('subtitle')} />
          </div>
          <WaveTimeline steps={steps} />
        </div>

        {/* Phones + tablets (<lg): header, then a vertical timeline (a narrow centred column on tablets) */}
        <div className="lg:hidden max-w-xl mx-auto">
          <div className="mb-[clamp(2rem,5svh,3rem)]">
            <SectionHeader motif="process" eyebrow={t('title')} title={t('subtitle')} align="start" />
          </div>
          <MobileTimeline steps={steps} />
        </div>

      </div>
    </section>
  );
}

'use client';

import { useTranslations } from 'next-intl';
import Image, { type StaticImageData } from 'next/image';

import SectionReveal from '@/components/ui/SectionReveal';
import SectionHeader from '@/components/ui/SectionHeader';

import dukeImg     from '../../../public/images/varieties/duke.webp';
import chandlerImg from '../../../public/images/varieties/chandler.webp';
import elliottImg  from '../../../public/images/varieties/elliott.webp';

const VARIETIES = [
  { key: 'duke',     image: dukeImg     },
  { key: 'chandler', image: chandlerImg },
  { key: 'elliott',  image: elliottImg  },
] as const;

const CARD_DELAYS = [0.3, 0.4, 0.5] as const;

interface CardData {
  key: string;
  image: StaticImageData;
  name: string;
  period: string;
  description: string;
}

// Open card: photo, then text on cream. No box, no shadow, no overlay.
function VarietyCard({ card }: { card: CardData }) {
  return (
    <article className="flex flex-col">
      <div className="relative aspect-[4/3] md:aspect-[4/5] overflow-hidden rounded-sm">
        <Image
          src={card.image}
          alt={card.name}
          fill
          placeholder="blur"
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>

      <div className="pt-6 mt-6 border-t border-blueberry/20">
        <p className="font-body text-sm sm:text-base uppercase tracking-[0.25em] font-semibold text-blueberry mb-2">
          {card.period}
        </p>
        <h3 className="font-heading font-normal text-3xl lg:text-4xl text-dark leading-tight mb-3">
          {card.name}
        </h3>
        <p className="font-body text-lg lg:text-xl text-dark/85 leading-relaxed text-pretty">
          {card.description}
        </p>
      </div>
    </article>
  );
}

export default function VarietiesSection() {
  const t = useTranslations('varieties');

  const cards: CardData[] = VARIETIES.map(({ key, image }) => ({
    key,
    image,
    name:        t(`${key}.name`),
    period:      t(`${key}.period`),
    description: t(`${key}.description`),
  }));

  return (
    <section id="varieties" className="relative bg-cream overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-6 py-[clamp(5rem,12svh,9rem)]">

        <div className="flex flex-col items-start mb-[clamp(2.5rem,7svh,5rem)]">
          <SectionHeader eyebrow={t('title')} title={t('subtitle')} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-14 md:gap-8 lg:gap-14">
          {cards.map((card, i) => (
            <SectionReveal key={card.key} delay={CARD_DELAYS[i]}>
              <VarietyCard card={card} />
            </SectionReveal>
          ))}
        </div>

      </div>
    </section>
  );
}

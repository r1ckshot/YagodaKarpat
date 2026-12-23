// Shared section heading: a small drawing + uppercase eyebrow, then a large serif title.
// `align="center"` puts the drawing on both sides of the eyebrow. Ornament props (icon, ornamentSrc, accentColor,
// ornamentLarge, reversedOrnaments, iconRowClassName) are still accepted while the old sections migrate; ignored.

import { SectionMotif, type Motif } from '@/components/ui/LineArt';
import SectionReveal from '@/components/ui/SectionReveal';

const TITLE_TEXT = {
  cream: 'text-cream',
  dark:  'text-navy',
} as const;

// Colour levels: on dark sections (cream title) the eyebrow is the light berry blue, on cream ones the berry blue.
const EYEBROW_TEXT = {
  cream: 'text-blueberry-light',
  dark:  'text-blueberry',
} as const;

interface SectionHeaderProps {
  /** Which section's own drawing stands beside the eyebrow. */
  motif: Motif;
  eyebrow: string;
  title: string;
  align?: 'start' | 'center';
  icon?: React.ReactNode;
  ornamentSrc?: string;
  accentColor?: 'forest' | 'berry';
  titleColor?: 'cream' | 'dark';
  ornamentLarge?: boolean;
  reversedOrnaments?: boolean;
  eyebrowRowClassName?: string;
  /** Replaces the default title margin-bottom. */
  titleMarginClassName?: string;
  /** Appended alongside the title margin. */
  titleClassName?: string;
  iconRowClassName?: string;
}

export default function SectionHeader({
  motif,
  eyebrow,
  title,
  align = 'center',
  titleColor = 'dark',
  eyebrowRowClassName = '',
  titleMarginClassName = 'mb-0',
  titleClassName = '',
}: SectionHeaderProps) {
  const center = align === 'center';
  const art = 'w-14 sm:w-20 h-auto shrink-0';

  return (
    <div className={`flex flex-col ${center ? 'items-center text-center' : 'items-start text-left'}`}>
      <SectionReveal>
        <div className={`flex items-center gap-3 sm:gap-4 ${EYEBROW_TEXT[titleColor]} mb-[clamp(0.875rem,2.2svh,1.5rem)] ${eyebrowRowClassName}`}>
          <SectionMotif motif={motif} className={art} />
          <p className={`font-body text-sm sm:text-base uppercase tracking-[0.3em] font-semibold ${center ? 'pl-[0.3em]' : ''}`}>
            {eyebrow}
          </p>
          {center && <SectionMotif motif={motif} className={`${art} -scale-x-100`} />}
        </div>
      </SectionReveal>
      <SectionReveal delay={0.1}>
        <h2 className={`font-heading font-normal text-[clamp(2.5rem,min(1.6rem_+_3.6vw,7.5svh),4.5rem)] ${TITLE_TEXT[titleColor]} leading-[1.06] tracking-[-0.01em] text-balance max-w-[20ch] ${titleMarginClassName} ${titleClassName}`}>
          {title}
        </h2>
      </SectionReveal>
    </div>
  );
}

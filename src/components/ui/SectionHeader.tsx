// Shared section heading: a short rule + uppercase eyebrow, then a large serif title.
// `align="center"` puts a rule on both sides of the eyebrow. Ornament props (icon, ornamentSrc, accentColor,
// ornamentLarge, reversedOrnaments, iconRowClassName) are still accepted while the old sections migrate; ignored.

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

const RULE_BG = {
  cream: 'bg-blueberry-light/70',
  dark:  'bg-blueberry',
} as const;

interface SectionHeaderProps {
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
  eyebrow,
  title,
  align = 'center',
  titleColor = 'dark',
  eyebrowRowClassName = '',
  titleMarginClassName = 'mb-0',
  titleClassName = '',
}: SectionHeaderProps) {
  const center = align === 'center';
  const rule = <span aria-hidden="true" className={`h-px w-10 shrink-0 ${RULE_BG[titleColor]}`} />;

  return (
    <div className={`flex flex-col ${center ? 'items-center text-center' : 'items-start text-left'}`}>
      <SectionReveal>
        <div className={`flex items-center gap-4 mb-[clamp(0.875rem,2.2svh,1.5rem)] ${eyebrowRowClassName}`}>
          {rule}
          <p className={`font-body text-sm sm:text-base uppercase tracking-[0.3em] font-semibold ${EYEBROW_TEXT[titleColor]} ${center ? 'pl-[0.3em]' : ''}`}>
            {eyebrow}
          </p>
          {center && rule}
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

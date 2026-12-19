// Shared section heading: small uppercase eyebrow, serif title, short thin rule.
// Alignment is inherited from the parent wrapper (items-center or items-start).
// Ornament-related props are kept optional so existing callers still compile; they are ignored.

import SectionReveal from '@/components/ui/SectionReveal';

const TITLE_TEXT = {
  cream: 'text-cream',
  dark:  'text-dark',
} as const;

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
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
  titleColor = 'dark',
  eyebrowRowClassName = '',
  titleMarginClassName = 'mb-[clamp(1.25rem,3svh,2rem)]',
  titleClassName = '',
  iconRowClassName = '',
}: SectionHeaderProps) {
  return (
    <>
      <SectionReveal>
        <p className={`font-body text-sm sm:text-base uppercase tracking-[0.3em] font-semibold text-blueberry mb-[clamp(0.75rem,2svh,1.25rem)] ${eyebrowRowClassName}`}>
          {eyebrow}
        </p>
      </SectionReveal>
      <SectionReveal delay={0.1}>
        <h2 className={`font-heading font-normal text-[clamp(2.125rem,1.5rem_+_2.5vw,3.5rem)] ${TITLE_TEXT[titleColor]} leading-[1.15] text-balance ${titleMarginClassName} ${titleClassName}`}>
          {title}
        </h2>
      </SectionReveal>
      <SectionReveal delay={0.2}>
        <div aria-hidden="true" className={`h-px w-14 bg-blueberry/40 ${iconRowClassName}`} />
      </SectionReveal>
    </>
  );
}

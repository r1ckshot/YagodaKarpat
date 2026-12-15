'use client';

import { useEffect } from 'react';
import { useLocale } from 'next-intl';
import { Globe } from 'lucide-react';
import { usePathname, useRouter, LOCALE_COOKIE } from '@/i18n/routing';
import { coverScreen } from '@/lib/transitionBus';
import { clearIntro } from '@/lib/splashState';

const LOCALES = [
  { code: 'uk' as const, label: 'Українська', short: 'УКР' },
  { code: 'en' as const, label: 'English',    short: 'EN' },
];

interface LanguageSwitcherProps {
  variant?: 'compact' | 'full';
}

export default function LanguageSwitcher({ variant = 'compact' }: LanguageSwitcherProps) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const otherLocale = LOCALES.find(l => l.code !== locale)?.code as 'uk' | 'en' | undefined;

  // Prefetch the other locale so navigation is instant when user switches.
  useEffect(() => {
    if (otherLocale) router.prefetch(pathname, { locale: otherLocale });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, otherLocale]);

  const switchLocale = async (newLocale: 'uk' | 'en') => {
    if (newLocale === locale) return;
    // Remember the choice for the bare domain (src/proxy.ts), one year
    document.cookie = `${LOCALE_COOKIE}=${newLocale}; path=/; max-age=31536000; samesite=lax`;
    const hash = window.location.hash;
    await coverScreen();                                                      // curtain sweeps in (~0.92s)
    clearIntro();                                                             // new page mounts with a static hero
    router.replace(pathname + hash, { locale: newLocale, scroll: false });   // navigate while covered, preserve hash
    // reveal is triggered by LocaleTransition on the new page after it mounts
  };

  // Both variants are the same segmented pill: one tap switches, the active language is filled.
  // compact (desktop navbar): globe + short codes; full (mobile menu): full-width, full names.
  const full = variant === 'full';
  return (
    <div className={`flex items-center gap-2 ${full ? 'w-full max-w-sm' : ''}`}>
      {!full && <Globe size={18} aria-hidden="true" className="text-white/70 shrink-0" />}
      <div role="group" aria-label="Мова / Language"
        className={`flex p-[3px] rounded-full border border-cream/25 font-body ${full ? 'w-full text-[15px]' : 'text-[15px]'}`}>
        {LOCALES.map(({ code, label, short }) => (
          <button
            key={code}
            onClick={() => switchLocale(code)}
            aria-pressed={code === locale}
            lang={code}
            className={`rounded-full transition-colors duration-200 ${full ? 'flex-1 py-2' : 'px-3 py-1'} ${
              code === locale
                ? 'bg-forest-deep text-cream font-semibold cursor-default'
                : 'text-cream/75 hover:text-cream'
            }`}
          >
            {full ? label : short}
          </button>
        ))}
      </div>
    </div>
  );
}

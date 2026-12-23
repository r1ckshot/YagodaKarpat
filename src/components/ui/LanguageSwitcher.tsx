'use client';

import { useEffect } from 'react';
import { useLocale } from 'next-intl';
import { Globe } from 'lucide-react';
import { usePathname, useRouter, LOCALE_COOKIE } from '@/i18n/routing';
import { coverScreen } from '@/lib/transitionBus';
import { clearIntro } from '@/lib/splashState';

const LOCALES = [
  { code: 'uk' as const, label: 'Українська' },
  { code: 'en' as const, label: 'English' },
];

interface LanguageSwitcherProps {
  variant?: 'compact' | 'full';
}

export default function LanguageSwitcher({ variant = 'compact' }: LanguageSwitcherProps) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const other = locale === 'uk' ? LOCALES[1] : LOCALES[0];

  // Prefetch the other locale so navigation is instant when user switches.
  useEffect(() => {
    router.prefetch(pathname, { locale: other.code });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, other.code]);

  const switchLocale = async () => {
    // Remember the choice for the bare domain (src/proxy.ts), one year
    document.cookie = `${LOCALE_COOKIE}=${other.code}; path=/; max-age=31536000; samesite=lax`;
    const hash = window.location.hash;
    await coverScreen();                                                      // curtain sweeps in (~0.92s)
    clearIntro();                                                             // new page mounts with a static hero
    router.replace(pathname + hash, { locale: other.code, scroll: false });   // navigate while covered, preserve hash
    // reveal is triggered by LocaleTransition on the new page after it mounts
  };

  // One button that names the language it switches to, in that language. A third language would turn it into a menu.
  // compact: desktop navbar; full: full-width button at the bottom of the mobile menu.
  return (
    <button
      type="button"
      onClick={switchLocale}
      lang={other.code}
      className={`flex items-center justify-center gap-2 rounded-full border border-cream/30 font-body text-base text-cream/90 transition-colors duration-200 hover:border-cream/60 hover:bg-cream/10 hover:text-cream ${
        variant === 'full' ? 'w-full max-w-sm py-3 text-lg' : 'px-4 py-1.5'
      }`}
    >
      <Globe size={18} aria-hidden="true" className="shrink-0" />
      {other.label}
    </button>
  );
}

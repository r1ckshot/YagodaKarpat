import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['uk', 'en'],
  defaultLocale: 'uk',
  // next-intl must not write the cookie itself: its prefetch of the other locale
  // would overwrite the visitor's choice. LanguageSwitcher sets LOCALE_COOKIE.
  localeCookie: false,
});

// The visitor's own language choice (set by LanguageSwitcher, read by src/proxy.ts on `/`)
export const LOCALE_COOKIE = 'NEXT_LOCALE';

export const { Link, redirect, usePathname, useRouter } = createNavigation(routing);

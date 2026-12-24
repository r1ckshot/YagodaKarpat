import { NextResponse, type NextRequest } from 'next/server';
import { routing, LOCALE_COOKIE } from '@/i18n/routing';

type Locale = (typeof routing.locales)[number];

// Picks the language for the bare domain only; /uk and /en are never redirected.
// Order: the visitor's own earlier choice, then a Ukrainian or Russian browser
// language (also Ukrainians abroad), then a visit from Ukraine, otherwise English.
function pickLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (saved && (routing.locales as readonly string[]).includes(saved)) return saved as Locale;

  const languages = (request.headers.get('accept-language') ?? '')
    .split(',')
    .map((part) => part.trim().toLowerCase());
  if (languages.some((l) => l.startsWith('uk') || l.startsWith('ru'))) return 'uk';

  // Vercel adds the visitor's country (from the IP); absent locally.
  if (request.headers.get('x-vercel-ip-country') === 'UA') return 'uk';

  return 'en';
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = `/${pickLocale(request)}`;
  // 308: with a temporary redirect Google kept the bare domain as the canonical page and dropped /en.
  // The answer depends on the visitor, so `no-store` below keeps browsers from remembering it.
  const response = NextResponse.redirect(url, 308);
  response.headers.set('Vary', 'Accept-Language, Cookie');
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

export const config = {
  matcher: '/',
};

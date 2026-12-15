import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';

export const dynamic = 'force-static';

// ягодакарпат.укр in punycode: sitemap URLs must be ASCII and match the canonical links
const BASE_URL = 'https://xn--80aaajf1bzamiw7k.xn--j1amh';

// List the final canonical locale URLs, not the bare root (it only 307-redirects).
// x-default is the bare root: it picks the language per visitor (src/proxy.ts).
const LANGUAGES = {
  uk: `${BASE_URL}/uk`,
  en: `${BASE_URL}/en`,
  'x-default': `${BASE_URL}/`,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.map((locale) => ({
    url: `${BASE_URL}/${locale}`,
    lastModified: new Date(),
    alternates: {
      languages: LANGUAGES,
    },
  }));
}

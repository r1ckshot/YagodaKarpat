import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    // ягодакарпат.укр in punycode (same host form as canonical links and the sitemap)
    sitemap: 'https://xn--80aaajf1bzamiw7k.xn--j1amh/sitemap.xml',
  };
}

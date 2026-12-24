import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // AVIF first (20-30% smaller), WebP fallback for browsers without AVIF support
    formats: ['image/avif', 'image/webp'],
  },
  // Baseline security headers — Vercel doesn't set these by default.
  // No script rules in the CSP on purpose: inline scripts (anti-flicker, JSON-LD) + Vercel Analytics
  // would need a nonce setup that's disproportionate for a static showcase site.
  async headers() {
    return [
      // Versioned public files (name-v1.ext) never change in place: replacing one means
      // a new version number, so browsers may keep it for a year.
      {
        source: '/:file(.*-v\\d+\\.(?:mp4|webp|svg))',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'" },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);

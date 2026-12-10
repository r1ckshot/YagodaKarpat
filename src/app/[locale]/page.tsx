import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { flyScript } from '@/lib/splashState';

import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import VarietiesSection from '@/components/sections/VarietiesSection';
import ProcessSection from '@/components/sections/ProcessSection';
import GallerySection from '@/components/sections/GallerySection';
import ContactSection from '@/components/sections/ContactSection';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <main>
        <HeroSection />
        {/* Measures the hero logo before first paint for the intro flight (splashState.ts) */}
        <script dangerouslySetInnerHTML={{ __html: flyScript }} />
        <AboutSection />
        <VarietiesSection />
        <ProcessSection />
        <GallerySection />
        <ContactSection />
      </main>
    </>
  );
}

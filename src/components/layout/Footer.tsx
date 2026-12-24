import { useTranslations } from 'next-intl';
import { PAGE_WIDTH, PAGE_SIDES } from '@/lib/layout';

export default function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="bg-dark" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
      <div className={`${PAGE_WIDTH} ${PAGE_SIDES} py-6 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-3`}>
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo/blueberry-v2.webp" alt="" width={448} height={343} loading="lazy" className="h-10 w-auto" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo/title-v2.svg" alt="Ягода Карпат" width={757} height={107} loading="lazy" className="h-7 w-auto" />
        </div>
        <p className="flex items-center gap-3 font-body text-[1.0625rem] text-cream/85 whitespace-nowrap">
          {t('region')}
          <span aria-hidden="true" className="w-px h-4 bg-cream/40" />
          © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}

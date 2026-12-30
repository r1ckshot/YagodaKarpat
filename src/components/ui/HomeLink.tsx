'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { coverScreen } from '@/lib/transitionBus';
import { clearIntro } from '@/lib/splashState';

/** Link from the 404 page to the home page through the curtain, as on a language switch.
 *  Only for pages outside [locale]: the curtain opens when the [locale] layout mounts (LocaleTransition). */
export default function HomeLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  const router = useRouter();

  const go = async (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // new tab or window: leave it to the browser
    e.preventDefault();
    await coverScreen();
    clearIntro();
    router.push(href);
  };

  return <Link href={href} onClick={go} className={className}>{children}</Link>;
}

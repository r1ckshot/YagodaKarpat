import { redirect } from 'next/navigation';

// Fallback only: src/proxy.ts answers `/` first and picks the language per visitor
export default function RootPage() {
  redirect('/uk');
}

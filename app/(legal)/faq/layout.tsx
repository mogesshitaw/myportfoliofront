import type { ReactNode } from 'react';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'FAQ',
  description:
    'Frequently asked questions about Moges Shitaw’s web development services, pricing, process, and technologies.',
  path: '/faq',
});

export default function FaqLayout({ children }: { children: ReactNode }) {
  return children;
}

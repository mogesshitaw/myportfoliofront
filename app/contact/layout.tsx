import type { ReactNode } from 'react';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Contact',
  description:
    'Get in touch with Moges Shitaw for web development, API engineering, freelance projects, or collaboration.',
  path: '/contact',
  keywords: ['Contact Moges Shitaw', 'Hire Full Stack Developer', 'Web Developer Ethiopia Contact'],
});

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}

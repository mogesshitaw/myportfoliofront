import type { ReactNode } from 'react';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'About Me',
  description:
    'Learn about Moges Shitaw — a Full Stack Developer based in Addis Ababa, Ethiopia experienced in React, Next.js, Node.js, TypeScript, and PostgreSQL.',
  path: '/about',
  image: '/images/about.jpg',
  keywords: ['About Moges Shitaw', 'Full Stack Developer Ethiopia', 'Software Developer Addis Ababa'],
});

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}

import type { ReactNode } from 'react';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Projects',
  description:
    'Explore full stack web applications, SaaS platforms, and software engineering projects built by Moges Shitaw.',
  path: '/myprojects',
  keywords: ['Moges Shitaw Projects', 'Next.js Projects', 'Full Stack Portfolio Projects'],
});

export default function MyProjectsLayout({ children }: { children: ReactNode }) {
  return children;
}

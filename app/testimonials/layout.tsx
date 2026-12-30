import type { ReactNode } from 'react';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Testimonials',
  description:
    'Read client reviews and feedback on web development and software projects delivered by Moges Shitaw.',
  path: '/testimonials',
});

export default function TestimonialsLayout({ children }: { children: ReactNode }) {
  return children;
}

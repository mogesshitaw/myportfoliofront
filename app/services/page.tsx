import { ServicesContent } from './services-content'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Services',
  description:
    'Full stack web development, responsive UI/UX design, REST API development, PostgreSQL/Prisma database architecture, and performance optimization by Moges Shitaw.',
  path: '/services',
  keywords: ['Web Development Services', 'Next.js Developer', 'API Development', 'Freelance Full Stack Developer'],
})

export default function ServicesPage() {
  return <ServicesContent />
}
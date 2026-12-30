import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { buildPageMetadata, DEFAULT_OG_IMAGE } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(`${apiUrl.replace(/\/+$/, '')}/projects/${id}`, {
      signal: controller.signal,
      next: { revalidate: 3600 },
    });
    clearTimeout(timeout);

    if (res.ok) {
      const payload = await res.json();
      const project = payload?.data;
      if (project?.title) {
        return buildPageMetadata({
          title: project.title,
          description:
            project.description ||
            `View ${project.title}, a software project built by Moges Shitaw.`,
          path: `/myprojects/${id}`,
          image: project.imageUrl || DEFAULT_OG_IMAGE,
          keywords: Array.isArray(project.technologies) ? project.technologies : undefined,
        });
      }
    }
  } catch {
    // Fall back to generic project metadata if API is unavailable at request/build time
  }

  return buildPageMetadata({
    title: 'Project Details',
    description: 'Explore project architecture, technologies, and live demo by Moges Shitaw.',
    path: `/myprojects/${id}`,
  });
}

export default function ProjectDetailLayout({ children }: { children: ReactNode }) {
  return children;
}

import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

interface SitemapProject {
  id: string;
  updatedAt?: string;
  createdAt?: string;
}

const staticRoutes: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/myprojects', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/services', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/testimonials', changeFrequency: 'weekly', priority: 0.75 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.75 },
  { path: '/faq', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
];

async function fetchPublicProjectRoutes(): Promise<MetadataRoute.Sitemap> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) return [];

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(`${apiUrl.replace(/\/+$/, '')}/projects/notoken`, {
      signal: controller.signal,
      next: { revalidate: 3600 },
    });
    clearTimeout(timeout);

    if (!res.ok) return [];
    const payload = await res.json();
    const projects: SitemapProject[] = Array.isArray(payload?.data) ? payload.data : [];

    return projects.map((project) => ({
      url: `${SITE_URL}/myprojects/${project.id}`,
      lastModified: project.updatedAt
        ? new Date(project.updatedAt)
        : project.createdAt
          ? new Date(project.createdAt)
          : new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }));
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const baseEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const projectEntries = await fetchPublicProjectRoutes();
  return [...baseEntries, ...projectEntries];
}

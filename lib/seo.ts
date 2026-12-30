import type { Metadata } from 'next';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://mogestech.vercel.app'
).replace(/\/+$/, '');

export const SITE_NAME = 'Moges Shitaw';
export const DEFAULT_TITLE = 'Moges Shitaw | Full Stack Developer';
export const DEFAULT_DESCRIPTION =
  'Portfolio of Moges Shitaw, a Full Stack Developer in Addis Ababa, Ethiopia specializing in React, Next.js, TypeScript, Node.js, Express, and PostgreSQL.';
export const DEFAULT_OG_IMAGE = '/images/hero.png';

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  noIndex?: boolean;
}

/**
 * Build consistent Next.js Metadata with canonical URL, OpenGraph, and Twitter tags.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  keywords,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${SITE_URL}${normalizedPath}`;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE_NAME,
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${title} - ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [image],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
            googleBot: {
              index: false,
              follow: false,
            },
          },
        }
      : {}),
  };
}

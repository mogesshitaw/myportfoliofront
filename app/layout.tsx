// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from './providers';
import { ChatProvider } from '@/contexts/ChatContext';
import ChatWrapper from '../components/ChatWrapper';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import './globals.css';
import { ColorSchemeScript } from '@mantine/core';
import {
    SITE_URL,
    SITE_NAME,
    DEFAULT_TITLE,
    DEFAULT_DESCRIPTION,
    DEFAULT_OG_IMAGE,
} from '@/lib/seo';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: DEFAULT_TITLE,
        template: `%s | ${SITE_NAME}`,
    },
    description: DEFAULT_DESCRIPTION,
    keywords: [
        'Moges Shitaw',
        'Full Stack Developer',
        'Web Developer Ethiopia',
        'Addis Ababa Developer',
        'React Developer',
        'Next.js Portfolio',
        'Node.js Developer',
        'TypeScript',
        'PostgreSQL',
        'Prisma',
    ],
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    alternates: {
        canonical: '/',
    },
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: SITE_URL,
        siteName: SITE_NAME,
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
        images: [
            {
                url: DEFAULT_OG_IMAGE,
                width: 1200,
                height: 630,
                alt: 'Moges Shitaw - Full Stack Developer Portfolio',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
        images: [DEFAULT_OG_IMAGE],
        creator: '@mogesshitaw',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    icons: {
        icon: '/images/ms-logo.jpg',
        shortcut: '/images/ms-logo.jpg',
        apple: '/images/ms-logo.jpg',
    },
      verification: {
    google: "ELR30G6xXst-RZP_0c_0p0tYmRAtWAZvfh-igJf6abw",
  },
};

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Person',
            '@id': `${SITE_URL}/#person`,
            name: SITE_NAME,
            url: SITE_URL,
            image: `${SITE_URL}/images/about.jpg`,
            jobTitle: 'Full Stack Developer',
            description: DEFAULT_DESCRIPTION,
            email: 'mailto:mogesshitaw318@gmail.com',
            address: {
                '@type': 'PostalAddress',
                addressLocality: 'Addis Ababa',
                addressCountry: 'ET',
            },
            sameAs: [
                'https://github.com/mogesshitaw',
                'https://linkedin.com/in/moges-shitaw',
                'https://twitter.com/mogesshitaw',
                'https://t.me/moges_shitaw',
            ],
            knowsAbout: [
                'React',
                'Next.js',
                'Node.js',
                'TypeScript',
                'PostgreSQL',
                'Prisma',
                'REST APIs',
            ],
        },
        {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            url: SITE_URL,
            name: `${SITE_NAME} Portfolio`,
            description: DEFAULT_DESCRIPTION,
            publisher: { '@id': `${SITE_URL}/#person` },
        },
    ],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <ColorSchemeScript defaultColorScheme="light" />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </head>
            <body className={inter.className} suppressHydrationWarning>
                <Providers>
                    <ChatProvider>
                        {children}
                        <ChatWrapper />
                    </ChatProvider>
                </Providers>
            </body>
        </html>
    );
}
import type React from 'react';
import type { Metadata } from 'next';
import '@/styles/globals.css';
import { SITE, SOCIAL_LINKS } from '@/constants/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s • ${SITE.title}`,
  },
  description: SITE.description,
  keywords: [...SITE.keywords],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    locale: SITE.locale,
    images: [
      {
        url: SITE.ogImage,
        width: 1200,
        height: 630,
        alt: `${SITE.title} – Open Graph Image`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.description,
    creator: SITE.creator,
    images: [SITE.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE.title,
    url: SITE.url,
    sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin],
    jobTitle: 'Software Developer',
    description: SITE.description,
  } as const;

  return (
    <html lang="en">
      <head>
        <link rel="canonical" href={SITE.url} />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen max-w-[1440px] mx-auto bg-gray-50 text-gray-900 antialiased">
        {children}
        <footer className="w-full py-6 flex items-center justify-center">
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              GitHub
            </a>
            <span>•</span>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              LinkedIn
            </a>
            <span>•</span>
            <a href={SOCIAL_LINKS.email} aria-label="Email">
              Email
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}

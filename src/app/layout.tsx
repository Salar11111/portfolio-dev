import type { Metadata } from 'next';
import { PERSON } from '@/lib/data';
import SiteChrome from '@/components/SiteChrome';
import SkipLink from '@/components/SkipLink';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${PERSON.name} — ${PERSON.title}`,
  description: PERSON.hero,
  alternates: { canonical: '/' },
  openGraph: {
    title: `${PERSON.name} — ${PERSON.title}`,
    description: PERSON.hero,
    url: '/',
    siteName: PERSON.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PERSON.name} — ${PERSON.title}`,
    description: PERSON.hero,
    creator: twitterHandle(),
  },
};

function twitterHandle(): string | undefined {
  try {
    return new URL(PERSON.twitter).pathname.replace(/^\//, '');
  } catch {
    return undefined;
  }
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&family=Instrument+Serif:ital@0;1&display=swap"
        />
      </head>
      <body>
        <SkipLink />
        <SiteChrome />
        <div className="site">{children}</div>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { WebsiteShell } from '@/components/shell/WebsiteShell';
import { getInformation } from '@/lib/data';

import '@/styles/globals.css';
import '@/styles/navigation.css';
import '@/styles/home.css';
import '@/styles/werks.css';
import '@/styles/case-study.css';
import '@/styles/information.css';
import '@/styles/archive.css';
import '@/styles/explore.css';

const helvetica = localFont({
  src: [
    {
      path: '../../public/fonts/HelveticaNeue-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../public/fonts/HelveticaNeue-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-helvetica',
  adjustFontFallback: 'Arial',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://hafwerks.com'),
  title: {
    default: 'HAFWERKS — Explorative Architecture, Objects and Spatial Design Practice',
    template: 'HAFWERKS — %s',
  },
  description: 'an Explorative Architecture, Objects and Spatial Design Practice.',
  keywords: [
    'HAF WERKS',
    'HAFWERKS',
    'Architecture',
    'Spatial Design',
    'Interior Design',
    'Object Design',
    'Installation',
    'Indonesia Architecture Studio',
    'Tangerang Selatan',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://hafwerks.com',
    siteName: 'HAF WERKS',
    title: 'HAFWERKS — Explorative Architecture, Objects and Spatial Design Practice',
    description: 'an Explorative Architecture, Objects and Spatial Design Practice.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HAFWERKS — Explorative Architecture, Objects and Spatial Design Practice',
    description: 'an Explorative Architecture, Objects and Spatial Design Practice.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const info = getInformation();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://hafwerks.com/#website',
        url: 'https://hafwerks.com',
        name: 'HAF WERKS',
        alternateName: 'HAFWERKS',
        description: info.about.description,
      },
      {
        '@type': 'ProfessionalService',
        '@id': 'https://hafwerks.com/#organization',
        name: 'HAF WERKS',
        alternateName: 'HAFWERKS',
        url: 'https://hafwerks.com',
        foundingDate: '2020',
        description: info.about.description,
        email: info.contact.email,
        telephone: info.contact.phoneRaw,
        sameAs: [info.contact.instagram],
        address: {
          '@type': 'PostalAddress',
          addressLocality: info.studio.city,
          addressCountry: 'ID',
        },
        knowsAbout: info.services,
        employee: info.people.map((person) => ({
          '@type': 'Person',
          name: person,
        })),
      },
      {
        '@type': 'SiteNavigationElement',
        '@id': 'https://hafwerks.com/#navigation',
        name: 'Main Navigation',
        hasPart: [
          {
            '@type': 'WebPage',
            name: 'Werks',
            description: 'Selected architecture, spatial design, and object case studies by HAF WERKS.',
            url: 'https://hafwerks.com/werks',
          },
          {
            '@type': 'WebPage',
            name: 'Werks — List',
            description: 'Complete chronological directory of HAF WERKS projects and commissions.',
            url: 'https://hafwerks.com/werks/list',
          },
          {
            '@type': 'WebPage',
            name: 'Explore',
            description: 'Interactive free-roam visual canvas of HAF WERKS works and spatial studies.',
            url: 'https://hafwerks.com/explore',
          },
          {
            '@type': 'WebPage',
            name: 'Information',
            description: 'Studio profile, services, team, and contact details for HAF WERKS.',
            url: 'https://hafwerks.com/information',
          },
        ],
      },
    ],
  };

  return (
    <html lang="en" className={helvetica.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>
          <WebsiteShell>{children}</WebsiteShell>
        </SmoothScroll>
      </body>
    </html>
  );
}

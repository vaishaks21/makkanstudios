import type { Metadata, Viewport } from 'next';
import './globals.css';
import '@/styles/base.css';
import '@/styles/home.css';
import '@/styles/sections.css';
import '@/styles/gallery.css';
import '@/styles/motion.css';
import MotionEffects from '@/components/motion/MotionEffects';
import StudioProvider from '@/components/providers/StudioProvider';
import { SITE_CONFIG } from '@/data/site-content';

export const viewport: Viewport = {
  themeColor: '#000000',
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  alternates: {
    canonical: '/',
  },
  title: {
    default: 'Makkan Studios — Stories With Claws | Ad Films, Posters & Digital Marketing',
    template: '%s — Makkan Studios',
  },
  description:
    'Independent creative and digital marketing studio in Thiruvananthapuram, Kerala. Ad films, theatrical movie posters, brand identities, and social campaigns with claws.',
  keywords: [
    'Makkan Studios',
    'Digital Marketing Studio Kerala',
    'Ad Films Thiruvananthapuram',
    'Movie Poster Design Kerala',
    'Creative Agency Trivandrum',
    'Friday Sweep Originals',
    'Branding and Social Media Creatives',
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: SITE_CONFIG.name,
    title: 'Makkan Studios — Stories With Claws',
    description:
      'Ad films, movie poster designs, branding, and social marketing creatives crafted in Thiruvananthapuram, Kerala.',
    images: [
      {
        url: '/og/makkan-studios-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Makkan Studios — Stories With Claws',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Makkan Studios — Stories With Claws',
    description:
      'Ad films, movie posters, branding & social marketing creatives in Thiruvananthapuram, Kerala.',
    images: ['/og/makkan-studios-og.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: '/favicon.svg',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AdvertisingAgency',
  name: SITE_CONFIG.name,
  slogan: SITE_CONFIG.tagline,
  url: SITE_CONFIG.siteUrl,
  image: `${SITE_CONFIG.siteUrl}/og/makkan-studios-og.jpg`,
  logo: `${SITE_CONFIG.siteUrl}/assets/Logo%20Yellow.webp`,
  email: SITE_CONFIG.email,
  telephone: SITE_CONFIG.phoneHref,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Thiruvananthapuram',
    addressRegion: 'Kerala',
    addressCountry: 'IN',
  },
  sameAs: [SITE_CONFIG.socials.instagram, SITE_CONFIG.socials.youtube],
  knowsAbout: [
    'Ad Films',
    'Movie Poster Design',
    'Digital Marketing',
    'Social Media Creatives',
    'Branding & Visual Identity',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <StudioProvider>
          {children}
          <MotionEffects />
        </StudioProvider>
      </body>
    </html>
  );
}

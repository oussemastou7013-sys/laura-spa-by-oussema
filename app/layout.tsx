import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jost',
  display: 'swap',
})

const siteUrl = 'https://laura-spa.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Laura Spa — Spa de luxe & Bien-être | Hammam Sousse',
    template: '%s | Laura Spa',
  },
  description:
    'Laura Spa & Laura Beauty & Kiné — Destination bien-être 5 étoiles à Hammam Sousse. Spa, hammam oriental, massages, kinésithérapie, soins visage, yoga, pilates et restaurant. Retrouvez votre équilibre.',
  keywords: [
    'spa Hammam Sousse',
    'Laura Spa',
    'massage Sousse',
    'hammam oriental',
    'kinésithérapie Sousse',
    'yoga pilates Kantaoui',
    'soin visage hydrafacial',
    'bien-être Tunisie',
  ],
  authors: [{ name: 'Laura Spa' }],
  generator: 'v0.app',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: siteUrl,
    siteName: 'Laura Spa',
    title: 'Laura Spa — Spa de luxe & Bien-être | Hammam Sousse',
    description:
      'Destination bien-être 5 étoiles : spa, hammam, massages, kinésithérapie, yoga, pilates et restaurant. Retrouvez votre équilibre.',
    images: [{ url: '/images/pool.jpg', width: 1200, height: 630, alt: 'Laura Spa' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Laura Spa — Spa de luxe & Bien-être',
    description:
      'Destination bien-être 5 étoiles à Hammam Sousse. Retrouvez votre équilibre.',
    images: ['/images/pool.jpg'],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#1f3a2e',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HealthAndBeautyBusiness',
  name: 'Laura Spa',
  alternateName: 'Laura Beauty & Kiné',
  slogan: 'Find your balance.',
  image: `${siteUrl}/images/pool.jpg`,
  url: siteUrl,
  email: 'laura.stir71@gmail.com',
  telephone: ['+21624137008', '+21656252804', '+21629389854'],
  priceRange: '$$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Route touristique Narjes, Kantaoui',
    addressLocality: 'Hammam Sousse',
    addressCountry: 'TN',
  },
  makesOffer: [
    { '@type': 'Offer', name: 'Spa & Massages' },
    { '@type': 'Offer', name: 'Kinésithérapie & Réhabilitation fonctionnelle' },
    { '@type': 'Offer', name: 'Soins visage & beauté' },
    { '@type': 'Offer', name: 'Yoga & Pilates' },
    { '@type': 'Offer', name: 'Restaurant' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${jost.variable} bg-background`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingCTA from '@/components/FloatingCTA';

export const metadata: Metadata = {
  metadataBase: new URL('https://wahcanttcoasters.com'),
  alternates: {
    canonical: '/',
  },
  title: {
    default: 'WAHCANTT Coasters For Tour | Safe & Comfortable Transport Service',
    template: '%s | WAHCANTT Coasters For Tour',
  },
  description: 'Book a coaster for rent in Wah Cantt, Pakistan. WAHCANTT Coasters For Tour offers comfortable 22, 29 and 33-seater transport for family tours, weddings, school trips, airport transfers and travel across Pakistan.',
  keywords: [
    'coaster for rent in Wah Cantt',
    'Wah Cantt coaster rental',
    'coaster booking Pakistan',
    'coaster hire near me',
    'tour transport Wah Cantt',
    'wedding coaster rental',
    'school tour coaster',
    'airport transfer Wah Cantt',
    '22 seater coaster',
    '29 seater coaster',
    '33 seater coaster',
  ],
  authors: [{ name: 'WAHCANTT Coasters For Tour' }],
  creator: 'WAHCANTT Coasters For Tour',
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: 'https://wahcanttcoasters.com',
    siteName: 'WAHCANTT Coasters For Tour',
    title: 'WAHCANTT Coasters For Tour | Safe & Comfortable Transport Service',
    description: 'Comfortable coaster rental in Wah Cantt for family tours, weddings, school trips, airport transfers and travel across Pakistan.',
    images: [
      {
        url: '/coaster-mountain-journey.png',
        width: 1672,
        height: 1000,
        alt: 'WAHCANTT coaster travelling through the mountains of Pakistan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WAHCANTT Coasters For Tour | Safe & Comfortable Transport',
    description: 'Book comfortable coaster rental in Wah Cantt for tours, events, airport transfers and travel across Pakistan.',
    images: ['/coaster-mountain-journey.png'],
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
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'WAHCANTT Coasters For Tour',
  description: 'Professional coaster rental and transport services for tours, weddings, corporate events, and more.',
  url: 'https://wahcanttcoasters.com',
  image: 'https://wahcanttcoasters.com/coaster-mountain-journey.png',
  areaServed: [
    { '@type': 'City', name: 'Wah Cantt' },
    { '@type': 'Country', name: 'Pakistan' },
  ],
  telephone: ['+923341944963', '+923139071373'],
  email: 'abdulwasaymalik757@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'New Gudwal',
    addressLocality: 'Wah Cantt',
    addressCountry: 'PK',
  },
  priceRange: '$$',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  sameAs: [
    'https://www.facebook.com/wahcanttcoasters',
    'https://www.instagram.com/wahcanttcoasters',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0D1B2A" />
        <link rel="icon" href="/file.svg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingCTA from '@/components/FloatingCTA';

export const metadata: Metadata = {
  metadataBase: new URL('https://wahcanttcoasters.com'),
  title: {
    default: 'WAHCANTT Coasters For Tour | Safe & Comfortable Transport Service',
    template: '%s | WAHCANTT Coasters For Tour',
  },
  description: 'WAHCANTT Coasters For Tour provides safe, comfortable and reliable coaster rental services for family tours, weddings, corporate trips, school tours, airport transfers and outstation travel in Wah Cantt, Pakistan.',
  keywords: ['coaster for rent', 'wahcantt coasters', 'coaster rental pakistan', 'tour bus rental', 'wedding transport', 'corporate travel pakistan', 'family tour coaster', 'wah cantt transport'],
  authors: [{ name: 'WAHCANTT Coasters For Tour' }],
  creator: 'WAHCANTT Coasters For Tour',
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: 'https://wahcanttcoasters.com',
    siteName: 'WAHCANTT Coasters For Tour',
    title: 'WAHCANTT Coasters For Tour | Safe & Comfortable Transport Service',
    description: 'Professional coaster rental services for all kinds of tours and travel needs in Wah Cantt, Pakistan.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WAHCANTT Coasters For Tour | Safe & Comfortable Transport',
    description: 'Professional coaster rental services for all kinds of tours and travel needs.',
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
        <link rel="canonical" href="https://wahcanttcoasters.com" />
        {/* Open Graph defaults */}
        <meta property="og:title" content="WAHCANTT Coasters For Tour | Safe & Comfortable Transport Service" />
        <meta property="og:description" content="Professional coaster rental services for all kinds of tours and travel needs in Wah Cantt, Pakistan." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://wahcanttcoasters.com" />
        <meta property="og:image" content="/file.svg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="WAHCANTT Coasters For Tour | Safe & Comfortable Transport" />
        <meta name="twitter:description" content="Professional coaster rental services for all kinds of tours and travel needs." />
        <meta name="twitter:image" content="/file.svg" />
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

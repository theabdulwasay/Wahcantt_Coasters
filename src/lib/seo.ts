import type { Metadata } from 'next';

const brandName = 'WAHCANTT Coasters For Tour';
const socialImage = {
  url: '/coaster-mountain-journey.png',
  width: 1672,
  height: 1000,
  alt: 'WAHCANTT coaster travelling through the mountains of Pakistan',
};

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
}: PageMetadataOptions): Metadata {
  const fullTitle = `${title} | ${brandName}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: 'website',
      locale: 'en_PK',
      url: path,
      siteName: brandName,
      title: fullTitle,
      description,
      images: [socialImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [socialImage.url],
    },
  };
}

import type { Metadata } from 'next';
import GalleryContent from './GalleryContent';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'View our gallery of coasters, happy customers, and memorable trips. See the quality and comfort of WAHCANTT Coasters For Tour.',
  openGraph: {
    title: 'Gallery | WAHCANTT Coasters For Tour',
    description: 'See our fleet of coasters and happy customer moments.',
  },
};

export default function GalleryPage() {
  return <GalleryContent />;
}

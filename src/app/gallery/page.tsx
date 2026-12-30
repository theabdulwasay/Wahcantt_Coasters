import GalleryContent from './GalleryContent';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Gallery',
  description: 'Explore WAHCANTT Coasters For Tour photos, coaster travel scenes and customer journeys from Wah Cantt and destinations across Pakistan.',
  path: '/gallery',
  keywords: ['Wah Cantt coaster photos', 'coaster tour gallery Pakistan', 'WAHCANTT Coasters fleet'],
});

export default function GalleryPage() {
  return <GalleryContent />;
}

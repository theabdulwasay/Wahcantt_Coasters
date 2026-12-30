import CoastersContent from './CoastersContent';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Our Coasters',
  description: 'Compare 22, 29 and 33-seater coaster rental options from WAHCANTT Coasters For Tour, with comfortable seating and professional drivers.',
  path: '/coasters',
  keywords: ['22 seater coaster for rent', '29 seater coaster for rent', '33 seater coaster Pakistan', 'coaster hire Wah Cantt'],
});

export default function CoastersPage() {
  return <CoastersContent />;
}

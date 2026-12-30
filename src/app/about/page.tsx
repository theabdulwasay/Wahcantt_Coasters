import AboutContent from './AboutContent';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'About Us',
  description: 'Learn about WAHCANTT Coasters For Tour, a trusted provider of safe coaster rental and group transport in Wah Cantt, Pakistan.',
  path: '/about',
  keywords: ['about WAHCANTT Coasters', 'Wah Cantt transport company', 'coaster rental Pakistan'],
});

export default function AboutPage() {
  return <AboutContent />;
}

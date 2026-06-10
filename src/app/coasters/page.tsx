import type { Metadata } from 'next';
import CoastersContent from './CoastersContent';

export const metadata: Metadata = {
  title: 'Our Coasters',
  description: 'Explore our fleet of well-maintained 22, 29 and 33 seater coasters. All coasters come with AC, comfortable seating and professional drivers.',
  openGraph: {
    title: 'Our Coasters | WAHCANTT Coasters For Tour',
    description: 'Well-maintained fleet of 22, 29 and 33 seater coasters with professional drivers.',
  },
};

export default function CoastersPage() {
  return <CoastersContent />;
}

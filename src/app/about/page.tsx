import type { Metadata } from 'next';
import AboutContent from './AboutContent';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about WAHCANTT Coasters For Tour — a trusted transport service provider in Wah Cantt, Pakistan. Safe, comfortable & reliable coaster rental services.',
  openGraph: {
    title: 'About Us | WAHCANTT Coasters For Tour',
    description: 'A trusted name in the transport industry, providing safe, comfortable and reliable coaster services.',
  },
};

export default function AboutPage() {
  return <AboutContent />;
}

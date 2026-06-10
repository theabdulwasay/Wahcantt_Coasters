import type { Metadata } from 'next';
import ServicesContent from './ServicesContent';

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Explore our transport services — family tours, wedding transport, corporate trips, school tours, airport transfers and outstation travel across Pakistan.',
  openGraph: {
    title: 'Our Services | WAHCANTT Coasters For Tour',
    description: 'Comfortable journeys, memorable experiences. Transport services for every occasion.',
  },
};

export default function ServicesPage() {
  return <ServicesContent />;
}

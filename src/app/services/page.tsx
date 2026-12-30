import ServicesContent from './ServicesContent';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Our Services',
  description: 'Hire a coaster in Wah Cantt for family tours, wedding transport, corporate trips, school tours, airport transfers and outstation travel across Pakistan.',
  path: '/services',
  keywords: ['coaster rental services Wah Cantt', 'wedding coaster hire', 'school trip transport', 'airport transfers Wah Cantt', 'group travel Pakistan'],
});

export default function ServicesPage() {
  return <ServicesContent />;
}

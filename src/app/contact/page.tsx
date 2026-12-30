import ContactContent from './ContactContent';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Contact Us',
  description: 'Contact WAHCANTT Coasters For Tour to book a coaster in Wah Cantt. Call 0334-1944963 or 0313-9071373, or email us for a travel quote.',
  path: '/contact',
  keywords: ['contact coaster rental Wah Cantt', 'book a coaster Wah Cantt', 'WAHCANTT Coasters phone number'],
});

export default function ContactPage() {
  return <ContactContent />;
}

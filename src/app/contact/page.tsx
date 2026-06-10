import type { Metadata } from 'next';
import ContactContent from './ContactContent';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with WAHCANTT Coasters For Tour. Call us at 0334-1944963, email abdulwasaymalik757@gmail.com, or visit us at New Gudwal, Wah Cantt.',
  openGraph: {
    title: 'Contact Us | WAHCANTT Coasters For Tour',
    description: 'Contact us for coaster bookings and inquiries. Available 24/7.',
  },
};

export default function ContactPage() {
  return <ContactContent />;
}

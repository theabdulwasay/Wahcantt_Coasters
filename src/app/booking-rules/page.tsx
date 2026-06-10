import type { Metadata } from 'next';
import BookingRulesContent from './BookingRulesContent';

export const metadata: Metadata = {
  title: 'Booking Rules',
  description: 'Read our booking rules, cancellation policy, and terms & conditions for coaster rental at WAHCANTT Coasters For Tour.',
  openGraph: {
    title: 'Booking Rules | WAHCANTT Coasters For Tour',
    description: 'Important booking rules and policies for coaster rental services.',
  },
};

export default function BookingRulesPage() {
  return <BookingRulesContent />;
}

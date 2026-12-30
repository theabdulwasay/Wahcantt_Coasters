import BookingRulesContent from './BookingRulesContent';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Booking Rules',
  description: 'Review booking, payment, cancellation and travel policies before hiring a WAHCANTT coaster in Wah Cantt, Pakistan.',
  path: '/booking-rules',
  keywords: ['coaster booking rules', 'coaster rental terms Pakistan', 'coaster cancellation policy'],
});

export default function BookingRulesPage() {
  return <BookingRulesContent />;
}

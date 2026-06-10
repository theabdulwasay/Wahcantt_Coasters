"use client";
import { CheckCircle, AlertTriangle, Info, Phone, MessageCircle } from 'lucide-react';
import PageHero from '@/components/PageHero';
import AnimatedSection from '@/components/AnimatedSection';
import styles from './booking.module.css';

const rules = [
  { title: 'Advance Booking', desc: 'Book your coaster at least 2-3 days in advance for guaranteed availability. Peak season bookings should be made earlier.', type: 'info' },
  { title: 'Payment Terms', desc: '50% advance payment is required to confirm your booking. Remaining 50% is due before departure.', type: 'info' },
  { title: 'Cancellation Policy', desc: 'Cancellation 48 hours before departure: Full refund. Within 24-48 hours: 50% refund. Less than 24 hours: No refund.', type: 'warning' },
  { title: 'Fuel & Tolls', desc: 'Fuel charges are included in the quoted price for standard routes. Toll charges may apply for specific routes.', type: 'info' },
  { title: 'Driver Accommodation', desc: 'For overnight trips, driver food and accommodation must be arranged by the customer.', type: 'info' },
  { title: 'Route Changes', desc: 'Any route changes after booking may result in additional charges. Please confirm your route in advance.', type: 'warning' },
  { title: 'Prohibited Items', desc: 'Smoking, alcohol and illegal substances are strictly prohibited on our coasters.', type: 'warning' },
  { title: 'Damage Policy', desc: 'Customers are responsible for any damage caused to the coaster during the trip.', type: 'warning' },
  { title: 'Overtime Charges', desc: 'Extra charges apply for trips exceeding the agreed duration. Discuss timing clearly at booking.', type: 'info' },
  { title: 'ID Requirement', desc: 'A valid CNIC or passport copy is required from the booking person for verification purposes.', type: 'info' },
];

export default function BookingRulesContent() {
  return (
    <>
      <main>
        <PageHero title="BOOKING RULES" subtitle="Please Read Before Booking" breadcrumb="Booking Rules" />

        <section className={`section ${styles.rulesSection}`}>
          <div className={`container ${styles.rulesContainer}`}>
            <AnimatedSection>
              <div className={styles.rulesIntro}>
                <Info size={24} />
                <p>Please read the following rules and policies carefully before making a booking. These ensure a smooth and hassle-free experience for everyone.</p>
              </div>
            </AnimatedSection>

            <div className={styles.rulesGrid}>
              {rules.map((rule, i) => (
                <AnimatedSection key={i} delay={i * 0.05}>
                  <div className={`${styles.ruleCard} ${styles[rule.type]}`}>
                    <div className={styles.ruleIcon}>
                      {rule.type === 'warning' ? <AlertTriangle size={20} /> : <CheckCircle size={20} />}
                    </div>
                    <div>
                      <h3>{rule.title}</h3>
                      <p>{rule.desc}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            <AnimatedSection>
              <div className={styles.bookingCta}>
                <h3>Ready to Book?</h3>
                <p>Contact us now to reserve your coaster for your next trip.</p>
                <div className={styles.bookingCtaBtns}>
                  <a href="tel:03341944963" className="btn-primary"><Phone size={16} /> Call 0334-1944963</a>
                  <a href="https://wa.me/923341944963" target="_blank" rel="noopener noreferrer" className="btn-navy"><MessageCircle size={16} /> WhatsApp</a>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>
    </>
  );
}

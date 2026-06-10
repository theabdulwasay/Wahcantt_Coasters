"use client";
import { motion } from 'framer-motion';
import { Users, Snowflake, Music, Wifi, Shield, CheckCircle } from 'lucide-react';
import PageHero from '@/components/PageHero';
import AnimatedSection from '@/components/AnimatedSection';
import styles from './coasters.module.css';

const coasters = [
  {
    name: '22 Seater Coaster',
    seats: 22,
    features: ['Air Conditioned', 'Comfortable Seats', 'Music System', 'Professional Driver', 'GPS Tracking', 'First Aid Kit'],
    ideal: 'Perfect for small family trips and group outings.',
    color: 'linear-gradient(135deg, #1a4a7a, #0D1B2A)',
  },
  {
    name: '29 Seater Coaster',
    seats: 29,
    features: ['Air Conditioned', 'Reclining Seats', 'Music System', 'Professional Driver', 'GPS Tracking', 'First Aid Kit'],
    ideal: 'Ideal for medium-sized groups, corporate events and weddings.',
    popular: true,
    color: 'linear-gradient(135deg, var(--gold), #D4A31E)',
  },
  {
    name: '33 Seater Coaster',
    seats: 33,
    features: ['Air Conditioned', 'Spacious Seating', 'Music System', 'Professional Driver', 'GPS Tracking', 'First Aid Kit'],
    ideal: 'Best for large groups, school tours and outstation travel.',
    color: 'linear-gradient(135deg, #1a4a7a, #0D1B2A)',
  },
];

const amenities = [
  { icon: <Snowflake size={24} />, label: 'Air Conditioning' },
  { icon: <Music size={24} />, label: 'Music System' },
  { icon: <Wifi size={24} />, label: 'USB Charging' },
  { icon: <Shield size={24} />, label: 'Safety First' },
  { icon: <Users size={24} />, label: 'Professional Driver' },
  { icon: <CheckCircle size={24} />, label: 'Well Maintained' },
];

export default function CoastersContent() {
  return (
    <>
      <main>
        <PageHero title="OUR COASTERS" subtitle="Well-Maintained Fleet for Every Journey" breadcrumb="Our Coasters" />

        <section className={`section ${styles.coastersSection}`}>
          <div className="container">
            <AnimatedSection>
              <h2 className="section-title">Choose Your <span>Coaster</span></h2>
              <p className="section-subtitle">We offer a range of well-maintained coasters to suit your group size and travel needs.</p>
            </AnimatedSection>

            <div className={styles.coastersGrid}>
              {coasters.map((coaster, i) => (
                <AnimatedSection key={i} delay={i * 0.15}>
                  <motion.div
                    className={`${styles.coasterCard} ${coaster.popular ? styles.popular : ''}`}
                    whileHover={{ y: -10 }}
                  >
                    {coaster.popular && <div className={styles.popularBadge}>MOST POPULAR</div>}
                    <div className={styles.coasterHeader} style={{ background: coaster.color }}>
                      <h3>{coaster.name}</h3>
                      <div className={styles.seatCount}>
                        <Users size={20} />
                        <span>{coaster.seats} Seats</span>
                      </div>
                    </div>
                    <div className={styles.coasterBody}>
                      <p className={styles.idealFor}>{coaster.ideal}</p>
                      <h4>Features:</h4>
                      <ul className={styles.featureList}>
                        {coaster.features.map((f, fi) => (
                          <li key={fi}><CheckCircle size={14} /> {f}</li>
                        ))}
                      </ul>
                      <a href="https://wa.me/923341944963?text=Hi%2C%20I%20want%20to%20book%20a%20{coaster.seats}%20seater%20coaster" target="_blank" rel="noopener noreferrer" className={styles.bookBtn}>
                        Book Now
                      </a>
                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Amenities */}
        <section className={styles.amenitiesSection}>
          <div className="container">
            <AnimatedSection>
              <h2 className="section-title" style={{ color: 'var(--white)' }}>Standard <span>Amenities</span></h2>
              <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.7)' }}>All our coasters come equipped with these standard features.</p>
            </AnimatedSection>
            <div className={styles.amenitiesGrid}>
              {amenities.map((a, i) => (
                <AnimatedSection key={i} delay={i * 0.1}>
                  <div className={styles.amenityCard}>
                    <div className={styles.amenityIcon}>{a.icon}</div>
                    <span>{a.label}</span>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

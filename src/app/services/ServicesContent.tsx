"use client";
import { motion } from 'framer-motion';
import { Users, Heart, Briefcase, GraduationCap, Plane, MapPin, Phone, MessageCircle } from 'lucide-react';
import PageHero from '@/components/PageHero';
import AnimatedSection from '@/components/AnimatedSection';
import styles from './services.module.css';

const services = [
  {
    icon: <Users size={32} />,
    title: 'FAMILY TOURS',
    desc: 'Enjoy quality time with your loved ones. We provide comfortable and safe coasters for family outings, picnics and vacations.',
    color: '#E8F4FD',
  },
  {
    icon: <Heart size={32} />,
    title: 'WEDDING TRANSPORT',
    desc: 'Make your big day stress-free with our reliable transport service for bride, groom and guest pick & drop.',
    color: '#FFF3E0',
  },
  {
    icon: <Briefcase size={32} />,
    title: 'CORPORATE TRIPS',
    desc: 'Professional travel solutions for meetings, conferences, seminars and corporate events. Punctuality and comfort guaranteed.',
    color: '#E8F5E9',
  },
  {
    icon: <GraduationCap size={32} />,
    title: 'SCHOOL / COLLEGE TOURS',
    desc: 'Safe and secure transport for students and staff for educational trips, excursions and events.',
    color: '#F3E5F5',
  },
  {
    icon: <Plane size={32} />,
    title: 'AIRPORT PICK & DROP',
    desc: 'Timely and comfortable airport transfers. We ensure you reach on time, every time.',
    color: '#E0F7FA',
  },
  {
    icon: <MapPin size={32} />,
    title: 'OUTSTATION TRAVEL',
    desc: 'Planning a long trip? We provide comfortable and reliable transport to all major cities across Pakistan.',
    color: '#FFF8E1',
  },
];

export default function ServicesContent() {
  return (
    <>
      <main>
        <PageHero
          title="OUR SERVICES"
          subtitle="Comfortable Journeys, Memorable Experiences"
          breadcrumb="Services"
        />

        <section className={`section ${styles.servicesSection}`}>
          <div className="container">
            <AnimatedSection>
              <p className="section-subtitle">We offer a wide range of transport services to make your travel safe, smooth and enjoyable. Whether it&apos;s a family trip or corporate event, we&apos;ve got you covered.</p>
            </AnimatedSection>
            <div className={styles.servicesGrid}>
              {services.map((service, i) => (
                <AnimatedSection key={i} delay={i * 0.1}>
                  <motion.div
                    className={styles.serviceCard}
                    whileHover={{ y: -10, boxShadow: '0 16px 50px rgba(0,0,0,0.12)' }}
                  >
                    <div className={styles.serviceIconWrap} style={{ background: service.color }}>
                      <div className={styles.serviceIcon}>{service.icon}</div>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.desc}</p>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Bar */}
        <AnimatedSection>
          <section className={styles.ctaBar}>
            <div className={`container ${styles.ctaBarInner}`}>
              <div className={styles.ctaBarText}>
                <Phone size={22} />
                <div>
                  <h3>Need a Coaster For Your Next Trip?</h3>
                  <p>We are just a call or message away!</p>
                </div>
              </div>
              <div className={styles.ctaBarBtns}>
                <a href="tel:03341944963" className={styles.ctaCallBtn}>
                  <Phone size={16} /> Call Now 0334-1944963
                </a>
                <a href="https://wa.me/923341944963" target="_blank" rel="noopener noreferrer" className={styles.ctaWaBtn}>
                  <MessageCircle size={16} /> WhatsApp 0334-1944963
                </a>
                <a href="/contact" className={styles.ctaBookBtn}>BOOK NOW</a>
              </div>
            </div>
          </section>
        </AnimatedSection>
      </main>
    </>
  );
}

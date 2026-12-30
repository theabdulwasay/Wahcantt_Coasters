"use client";
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, MessageCircle, Shield, Users, Clock, Bus, Heart, Briefcase, GraduationCap, Plane, MapPin, Star, CheckCircle } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';
import styles from './page.module.css';

const services = [
  { icon: <Users size={28} />, title: 'FAMILY TOURS', desc: 'Enjoy quality time with your family in comfort.' },
  { icon: <Heart size={28} />, title: 'WEDDING TRANSPORT', desc: 'Elegant & reliable transport for your special events.' },
  { icon: <Briefcase size={28} />, title: 'CORPORATE TRIPS', desc: 'Professional transportation for business travels.' },
  { icon: <GraduationCap size={28} />, title: 'SCHOOL / COLLEGE TOURS', desc: 'Safe and comfortable travel for educational trips.' },
  { icon: <Plane size={28} />, title: 'AIRPORT PICK & DROP', desc: 'Timely airport transfers with comfort.' },
  { icon: <MapPin size={28} />, title: 'OUTSTATION TRAVEL', desc: 'Long distance travel with safety and ease.' },
];

const stats = [
  { number: '1000+', label: 'Happy Customers' },
  { number: '15+', label: 'Coasters' },
  { number: '50+', label: 'Popular Destinations' },
  { number: '100%', label: 'Customer Satisfaction' },
];

export default function Home() {
  return (
    <>
      <main>
        {/* Hero Section */}
        <section className={styles.hero}>
          <Image
            src="/coaster-mountain-journey.png"
            alt="Comfortable coaster travelling on a scenic mountain road in Pakistan"
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
          />
          <div className={styles.heroOverlay}></div>
          <div className={`container ${styles.heroContent}`}>
            <p className={styles.heroEyebrow}>
              <MapPin size={16} /> WAH CANTT COASTER RENTAL & TOUR TRANSPORT
            </p>
            <motion.h1
              className={styles.heroTitle}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              COASTER RENTAL<br />
              <span className={styles.heroTitleGold}>FOR EVERY JOURNEY</span>
            </motion.h1>
            <motion.p
              className={styles.heroTagline}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Safe <span>•</span> Comfortable <span>•</span> On Time
            </motion.p>
            <motion.p
              className={styles.heroDesc}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Book a comfortable coaster in Wah Cantt for family tours, weddings, school trips,
              airport transfers and travel across Pakistan. Your journey, our responsibility.
            </motion.p>
            <motion.div
              className={styles.heroBtns}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <a href="tel:03341944963" className="btn-primary">
                <Phone size={18} /> CALL NOW
              </a>
              <a
                href="https://wa.me/923341944963?text=Hi%2C%20I%20want%20to%20book%20a%20coaster"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappBtn}
              >
                <MessageCircle size={18} /> WHATSAPP
              </a>
              <Link href="/coasters" className={styles.heroTextLink}>
                Explore our coasters <ArrowRight size={17} />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Features Bar */}
        <AnimatedSection>
          <section className={styles.featuresBar}>
            <div className={`container ${styles.featuresGrid}`}>
              <div className={styles.featureItem}>
                <Bus size={28} className={styles.featureIcon} />
                <div>
                  <h3>AVAILABLE SEATS</h3>
                  <p>22 Seater • 29 Seater • 33 Seater</p>
                </div>
              </div>
              <div className={styles.featureDivider}></div>
              <div className={styles.featureItem}>
                <Shield size={28} className={styles.featureIcon} />
                <div>
                  <h3>DRIVER INCLUDED</h3>
                  <p>Professional & Experienced Drivers</p>
                </div>
              </div>
              <div className={styles.featureDivider}></div>
              <div className={styles.featureItem}>
                <CheckCircle size={28} className={styles.featureIcon} />
                <div>
                  <h3>COMFORT & SAFETY</h3>
                  <p>Your Safety is Our Priority</p>
                </div>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Services Section */}
        <section className={`section ${styles.servicesSection}`}>
          <div className="container">
            <AnimatedSection>
              <h2 className="section-title">OUR <span>SERVICES</span></h2>
              <p className="section-subtitle">We offer a wide range of transport services to make your travel safe, smooth and enjoyable.</p>
            </AnimatedSection>
            <div className={styles.servicesGrid}>
              {services.map((service, i) => (
                <AnimatedSection key={i} delay={i * 0.1}>
                  <motion.div
                    className={styles.serviceCard}
                    whileHover={{ y: -8, boxShadow: '0 12px 40px rgba(0,0,0,0.12)' }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className={styles.serviceIcon}>{service.icon}</div>
                    <h3>{service.title}</h3>
                    <p>{service.desc}</p>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className={`section ${styles.whySection}`}>
          <div className={`container ${styles.whyGrid}`}>
            <AnimatedSection>
              <div className={styles.whyImageWrap}>
                <Image
                  src="/coaster-mountain-journey.png"
                  alt="WAHCANTT Coasters For Tour"
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className={styles.whyImage}
                />
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <div className={styles.whyContent}>
                <h2 className={styles.whyTitle}>WHY CHOOSE <span>US?</span></h2>
                <div className="gold-line"></div>
                <p className={styles.whyDesc}>WAHCANTT Coasters For Tour is a trusted name in the transport industry, providing safe, comfortable and reliable coaster services.</p>
                <div className={styles.whyList}>
                  {[
                    { icon: <Shield size={20} />, title: 'Safe & Reliable', desc: 'Your safety is our top priority.' },
                    { icon: <Users size={20} />, title: 'Professional Drivers', desc: 'Experienced & courteous drivers.' },
                    { icon: <Bus size={20} />, title: 'Well Maintained Coasters', desc: 'Clean, comfortable & on-time.' },
                    { icon: <Clock size={20} />, title: 'On Time Service', desc: 'We value your time.' },
                    { icon: <Star size={20} />, title: '24/7 Support', desc: 'We are always here to help you.' },
                  ].map((item, i) => (
                    <div key={i} className={styles.whyItem}>
                      <div className={styles.whyItemIcon}>{item.icon}</div>
                      <div>
                        <h4>{item.title}</h4>
                        <p>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Business Owner Spotlight */}
        <section className={`section ${styles.ownerSection}`}>
          <div className={`container ${styles.ownerGrid}`}>
            <AnimatedSection>
              <div className={styles.ownerImageFrame}>
                <Image
                  src="/owner-blue-suit.jpg"
                  alt="Business owner of WAHCANTT Coasters For Tour"
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className={styles.ownerImage}
                />
                <span className={styles.ownerImageLabel}>A service built on trust</span>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.15}>
              <div className={styles.ownerContent}>
                <p className={styles.ownerEyebrow}>PERSONAL SERVICE. EVERY JOURNEY.</p>
                <h2 className={styles.ownerTitle}>Meet the <span>business owner</span></h2>
                <div className="gold-line"></div>
                <p className={styles.ownerDescription}>
                  WAHCANTT Coasters For Tour is committed to making every trip safe, comfortable
                  and dependable. From your first booking to your destination, we put personal
                  care and reliable service first. Originally from Pormiana, Tehsil Hassan Abdal,
                  District Attock, the owner now lives in Lalarukh, Wah Cantt.
                </p>
                <Link href="/business-owner" className={styles.ownerLink}>
                  Meet the owner <ArrowRight size={18} />
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Stats Section */}
        <section className={styles.statsSection}>
          <div className={`container ${styles.statsGrid}`}>
            {stats.map((stat, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className={styles.statItem}>
                  <h3 className={styles.statNumber}>{stat.number}</h3>
                  <p className={styles.statLabel}>{stat.label}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <AnimatedSection>
          <section className={styles.ctaSection}>
            <div className={`container ${styles.ctaContent}`}>
              <h2>Need a Coaster For Your Next Trip?</h2>
              <p>We are just a call or message away!</p>
              <div className={styles.ctaBtns}>
                <a href="tel:03341944963" className="btn-primary">
                  <Phone size={18} /> Call Now: 0334-1944963
                </a>
                <a
                  href="https://wa.me/923341944963"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <MessageCircle size={18} /> WhatsApp Us
                </a>
              </div>
            </div>
          </section>
        </AnimatedSection>
      </main>
    </>
  );
}

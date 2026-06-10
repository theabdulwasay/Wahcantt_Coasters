"use client";
import { Shield, Users, Bus, Clock, Star, Heart, Target } from 'lucide-react';
import PageHero from '@/components/PageHero';
import AnimatedSection from '@/components/AnimatedSection';
import styles from './about.module.css';

const stats = [
  { number: '1000+', label: 'Happy Customers' },
  { number: '15+', label: 'Coasters' },
  { number: '50+', label: 'Popular Destinations' },
  { number: '100%', label: 'Customer Satisfaction' },
];

export default function AboutContent() {
  return (
    <>
      <main>
        <PageHero title="ABOUT US" subtitle="Your Journey, Our Responsibility" breadcrumb="About Us" />

        {/* Who We Are */}
        <section className={`section ${styles.whoSection}`}>
          <div className={`container ${styles.whoGrid}`}>
            <AnimatedSection>
              <div className={styles.whoContent}>
                <h2 className={styles.sectionHeading}>WHO WE <span>ARE</span></h2>
                <div className="gold-line"></div>
                <p>We are a professional transport service provider based in Wah Cantt, committed to delivering high-quality travel experiences to our customers. Whether it&apos;s a family trip, corporate event, school tour, or airport transfer — we ensure a safe, on-time and comfortable journey every time.</p>
                <p>Our well-maintained coasters and experienced drivers make your journey smooth, enjoyable and worry-free.</p>
                <div className={styles.missionBox}>
                  <Target size={24} className={styles.missionIcon} />
                  <div>
                    <h4>Our Mission</h4>
                    <p>To provide safe, reliable and comfortable transport services with a focus on customer satisfaction.</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className={styles.whyChoose}>
                <h3>WHY CHOOSE US?</h3>
                <div className={styles.whyList}>
                  {[
                    { icon: <Shield size={18} />, title: 'Safe & Reliable', desc: 'Your safety is our top priority.' },
                    { icon: <Users size={18} />, title: 'Professional Drivers', desc: 'Experienced & courteous drivers.' },
                    { icon: <Bus size={18} />, title: 'Well Maintained Coasters', desc: 'Clean, comfortable & on-time.' },
                    { icon: <Clock size={18} />, title: 'On Time Service', desc: 'We value your time.' },
                    { icon: <Star size={18} />, title: '24/7 Support', desc: 'We are always here to help you.' },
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

        {/* Stats */}
        <section className={styles.statsSection}>
          <div className={`container ${styles.statsGrid}`}>
            {stats.map((stat, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className={styles.statItem}>
                  <Heart size={24} className={styles.statIcon} />
                  <h3>{stat.number}</h3>
                  <p>{stat.label}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

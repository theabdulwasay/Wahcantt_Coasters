import Image from 'next/image';
import PageHero from '@/components/PageHero';
import AnimatedSection from '@/components/AnimatedSection';
import { Award, Bus, HeartHandshake, MapPin, ShieldCheck } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import styles from './owner.module.css';

export const metadata = createPageMetadata({
  title: 'Business Owner',
  description: 'Meet the business owner of WAHCANTT Coasters For Tour, originally from Pormiana in Hassan Abdal, Attock, and now living in Lalarukh, Wah Cantt.',
  path: '/business-owner',
  keywords: ['Wah Cantt coaster business owner', 'Pormiana Hassan Abdal', 'Lalarukh Wah Cantt', 'Attock coaster transport'],
});

const values = [
  { icon: ShieldCheck, title: 'Safety First', text: 'Every journey is planned with passenger safety as the highest priority.' },
  { icon: HeartHandshake, title: 'Personal Care', text: 'Friendly, respectful and attentive service for every customer.' },
  { icon: Bus, title: 'Reliable Fleet', text: 'Clean, comfortable coasters maintained for dependable travel.' },
  { icon: Award, title: 'Trusted Service', text: 'A commitment to honest service and complete customer satisfaction.' },
];

export default function BusinessOwnerPage() {
  return (
    <main>
      <PageHero
        title="BUSINESS OWNER"
        subtitle="The person behind safe and reliable journeys"
        breadcrumb="Business Owner"
      />

      <section className={`section ${styles.ownerSection}`}>
        <div className={`container ${styles.ownerGrid}`}>
          <AnimatedSection>
            <div className={styles.profileVisual}>
              <div className={styles.mainImageFrame}>
                <Image
                  src="/owner-blue-suit.jpg"
                  alt="Business owner of WAHCANTT Coasters For Tour"
                  fill
                  sizes="(max-width: 900px) 100vw, 40vw"
                  priority
                />
              </div>
              <div className={styles.ownerBadge}>
                <span>WAHCANTT</span>
                <strong>Business Owner</strong>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className={styles.ownerContent}>
              <p className={styles.eyebrow}>MEET THE OWNER</p>
              <h2>Building trust with every <span>journey</span></h2>
              <div className="gold-line" />
              <p>
                WAHCANTT Coasters For Tour is built on a simple promise: every passenger should feel safe,
                comfortable and respected. The business owner personally focuses on dependable service,
                well-maintained coasters and courteous travel experiences.
              </p>
              <p>
                From family tours and weddings to corporate trips and airport transfers, the mission is to
                make every booking smooth, transparent and on time.
              </p>
              <div className={styles.ownerOrigin}>
                <MapPin size={21} aria-hidden="true" />
                <p>
                  Originally from <strong>Pormiana, Tehsil Hassan Abdal, District Attock</strong>,
                  and now living in <strong>Lalarukh, Wah Cantt</strong>.
                </p>
              </div>
              <a href="tel:03341944963" className="btn-primary">Contact the Business Owner</a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className={styles.valuesSection}>
        <div className="container">
          <AnimatedSection>
            <div className={styles.sectionHeading}>
              <p className={styles.eyebrow}>OUR COMMITMENT</p>
              <h2>Values that drive <span>the service</span></h2>
            </div>
          </AnimatedSection>
          <div className={styles.valuesGrid}>
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <AnimatedSection key={value.title} delay={index * 0.08}>
                  <div className={styles.valueCard}>
                    <div className={styles.valueIcon}><Icon size={26} /></div>
                    <h3>{value.title}</h3>
                    <p>{value.text}</p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      <section className={`section ${styles.gallerySection}`}>
        <div className="container">
          <AnimatedSection>
            <div className={styles.sectionHeading}>
              <p className={styles.eyebrow}>A PERSONAL CONNECTION</p>
              <h2>Behind <span>the business</span></h2>
            </div>
          </AnimatedSection>
          <div className={styles.photoGrid}>
            <AnimatedSection>
              <Image
                src="/owner-grey-vest.jpg"
                alt="Business owner in traditional formal attire"
                fill
                sizes="(max-width: 560px) 100vw, 50vw"
              />
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <Image
                src="/owner-casual.jpg"
                alt="Business owner in a casual setting"
                fill
                sizes="(max-width: 560px) 100vw, 50vw"
              />
            </AnimatedSection>
          </div>
        </div>
      </section>
    </main>
  );
}

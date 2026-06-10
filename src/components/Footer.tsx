import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, ChevronRight, ArrowUp } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        {/* Company Info */}
        <div className={styles.col}>
          <div className={styles.footerLogo}>
            <span className={styles.footerLogoIcon}>🚌</span>
            <div>
              <h3 className={styles.footerBrand}>WAHCANTT</h3>
              <p className={styles.footerBrandSub}>COASTERS FOR TOUR</p>
            </div>
          </div>
          <p className={styles.footerDesc}>
            Your journey, our responsibility. We provide safe, comfortable and reliable coaster services for all your travel needs.
          </p>
          <div className={styles.socialLinks}>
            <a href="https://facebook.com/wahcanttcoasters" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>
            <a href="https://instagram.com/wahcanttcoasters" target="_blank" rel="noopener noreferrer" aria-label="Instagram">in</a>
            <a href="https://youtube.com/@wahcanttcoasters" target="_blank" rel="noopener noreferrer" aria-label="YouTube">yt</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Quick Links</h4>
          <div className={styles.goldLine}></div>
          <ul className={styles.linkList}>
            {[
              { href: '/', label: 'Home' },
              { href: '/about', label: 'About Us' },
              { href: '/coasters', label: 'Our Coasters' },
              { href: '/services', label: 'Services' },
              { href: '/booking-rules', label: 'Booking Rules' },
              { href: '/gallery', label: 'Gallery' },
              { href: '/contact', label: 'Contact Us' },
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.footerLink}>
                  <ChevronRight size={14} /> {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Our Services</h4>
          <div className={styles.goldLine}></div>
          <ul className={styles.linkList}>
            {['Family Tours', 'Wedding Transport', 'Corporate Trips', 'School/College Tours', 'Airport Pick & Drop', 'Outstation Travel'].map((s) => (
              <li key={s}>
                <Link href="/services" className={styles.footerLink}>
                  <ChevronRight size={14} /> {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Contact Info</h4>
          <div className={styles.goldLine}></div>
          <div className={styles.contactList}>
            <div className={styles.contactItem}>
              <MapPin size={18} className={styles.contactIcon} />
              <span>New Gudwal, Wah Cantt, Pakistan</span>
            </div>
            <div className={styles.contactItem}>
              <Phone size={18} className={styles.contactIcon} />
              <div>
                <a href="tel:03341944963">0334-1944963</a>
                <br />
                <a href="tel:03139071373">0313-9071373</a>
              </div>
            </div>
            <div className={styles.contactItem}>
              <Mail size={18} className={styles.contactIcon} />
              <a href="mailto:abdulwasaymalik757@gmail.com">abdulwasaymalik757@gmail.com</a>
            </div>
            <div className={styles.contactItem}>
              <Clock size={18} className={styles.contactIcon} />
              <span>24/7 Available</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottomBar}>
        <div className={`container ${styles.bottomBarInner}`}>
          <p>&copy; {new Date().getFullYear()} WAHCANTT Coasters For Tour. All Rights Reserved.</p>
          <a href="#" className={styles.backToTop} aria-label="Back to top">
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

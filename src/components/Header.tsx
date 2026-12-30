'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, Menu, X, ChevronRight } from 'lucide-react';
import styles from './Header.module.css';

const navLinks = [
  { href: '/', label: 'HOME' },
  { href: '/about', label: 'ABOUT US' },
  { href: '/coasters', label: 'OUR COASTERS' },
  { href: '/services', label: 'SERVICES' },
  { href: '/booking-rules', label: 'BOOKING RULES' },
  { href: '/gallery', label: 'GALLERY' },
  { href: '/business-owner', label: 'BUSINESS OWNER' },
  { href: '/contact', label: 'CONTACT US' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const closeMenu = () => setMobileOpen(false);
    window.addEventListener('popstate', closeMenu);
    return () => window.removeEventListener('popstate', closeMenu);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarInner}`}>
          <div className={styles.topBarLeft}>
            <a href="mailto:abdulwasaymalik757@gmail.com" className={styles.topBarLink}>
              <Mail size={14} /> abdulwasaymalik757@gmail.com
            </a>
            <a href="tel:03341944963" className={styles.topBarLink}>
              <Phone size={14} /> 0334-1944963
            </a>
            <a href="tel:03139071373" className={styles.topBarLink}>
              <Phone size={14} /> 0313-9071373
            </a>
          </div>
          <div className={styles.topBarRight}>
            <span>Follow Us:</span>
            <a href="https://facebook.com/wahcanttcoasters" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>
            <a href="https://instagram.com/wahcanttcoasters" target="_blank" rel="noopener noreferrer" aria-label="Instagram">in</a>
            <a href="https://youtube.com/@wahcanttcoasters" target="_blank" rel="noopener noreferrer" aria-label="YouTube">yt</a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <motion.header
        className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className={`container ${styles.headerInner}`}>
          <Link href="/" className={styles.logo}>
            <div className={styles.logoIcon}>🚌</div>
            <div className={styles.logoText}>
              <span className={styles.logoTitle}>WAHCANTT</span>
              <span className={styles.logoSub}>COASTERS FOR TOUR</span>
            </div>
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles.navLink} ${pathname === link.href ? styles.active : ''}`}
                aria-current={pathname === link.href ? 'page' : undefined}
              >
                {link.label}
                {pathname === link.href && (
                  <motion.div className={styles.activeBar} layoutId="activeBar" />
                )}
              </Link>
            ))}
          </nav>

          <button
            className={styles.menuBtn}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-navigation"
              className={styles.mobileMenu}
              aria-label="Mobile navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className={`${styles.mobileLink} ${pathname === link.href ? styles.mobileActive : ''}`}
                    onClick={() => setMobileOpen(false)}
                    aria-current={pathname === link.href ? 'page' : undefined}
                  >
                    <ChevronRight size={16} /> {link.label}
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}

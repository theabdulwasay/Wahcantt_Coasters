'use client';
import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';
import styles from './FloatingCTA.module.css';

export default function FloatingCTA() {
  return (
    <motion.div
      className={styles.floatingBar}
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
    >
      <a href="tel:03341944963" className={styles.callBtn}>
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
    </motion.div>
  );
}

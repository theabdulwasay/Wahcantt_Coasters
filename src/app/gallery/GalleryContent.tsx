"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X } from 'lucide-react';
import PageHero from '@/components/PageHero';
import AnimatedSection from '@/components/AnimatedSection';
import styles from './gallery.module.css';

const categories = ['All', 'Coasters', 'Trips', 'Interior'];

const galleryItems = [
  { id: 1, category: 'Coasters', title: 'Toyota Coaster - Exterior', color: '#1a3a5c' },
  { id: 2, category: 'Interior', title: 'Comfortable Interior', color: '#2a4a6c' },
  { id: 3, category: 'Trips', title: 'Family Tour to Naran', color: '#0D1B2A' },
  { id: 4, category: 'Coasters', title: '29 Seater Coaster', color: '#1B2D45' },
  { id: 5, category: 'Interior', title: 'Spacious Seating', color: '#243b53' },
  { id: 6, category: 'Trips', title: 'Wedding Transport', color: '#0D1B2A' },
  { id: 7, category: 'Coasters', title: '33 Seater Coaster', color: '#1a3a5c' },
  { id: 8, category: 'Trips', title: 'Corporate Trip', color: '#2a4a6c' },
  { id: 9, category: 'Interior', title: 'AC System', color: '#1B2D45' },
];

export default function GalleryContent() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedItem, setSelectedItem] = useState<number | null>(null);

  const filtered = activeFilter === 'All' ? galleryItems : galleryItems.filter(item => item.category === activeFilter);
  const selectedGalleryItem = selectedItem !== null ? galleryItems.find(item => item.id === selectedItem) : null;

  return (
    <>
      <main>
        <PageHero title="GALLERY" subtitle="Our Fleet & Memorable Journeys" breadcrumb="Gallery" />

        <section className={`section ${styles.gallerySection}`}>
          <div className="container">
            <AnimatedSection>
              <div className={styles.filters}>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    className={`${styles.filterBtn} ${activeFilter === cat ? styles.filterActive : ''}`}
                    onClick={() => setActiveFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </AnimatedSection>

            <motion.div className={styles.galleryGrid} layout>
              <AnimatePresence>
                {filtered.map((item, i) => (
                  <motion.div
                    key={item.id}
                    className={styles.galleryItem}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    onClick={() => setSelectedItem(item.id)}
                  >
                    <div className={styles.galleryImage} style={{ background: item.color }}>
                      <Camera size={40} className={styles.galleryPlaceholderIcon} />
                      <span className={styles.galleryPlaceholderText}>{item.title}</span>
                    </div>
                    <div className={styles.galleryOverlay}>
                      <span className={styles.galleryCategory}>{item.category}</span>
                      <h4>{item.title}</h4>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedGalleryItem && (
            <motion.div
              className={styles.lightbox}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
            >
              <button className={styles.lightboxClose} onClick={() => setSelectedItem(null)}>
                <X size={28} />
              </button>
              <motion.div
                className={styles.lightboxContent}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className={styles.lightboxImage} style={{ background: selectedGalleryItem.color }}>
                  <Camera size={60} style={{ color: 'rgba(255,255,255,0.3)' }} />
                  <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: '12px' }}>{selectedGalleryItem.title}</p>
                </div>
                <div className={styles.lightboxInfo}>
                  <span>{selectedGalleryItem.category}</span>
                  <h3>{selectedGalleryItem.title}</h3>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}

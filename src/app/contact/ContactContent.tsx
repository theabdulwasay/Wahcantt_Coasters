"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle, User, AtSign } from 'lucide-react';
import PageHero from '@/components/PageHero';
import AnimatedSection from '@/components/AnimatedSection';
import styles from './contact.module.css';

const contactCards = [
  { icon: <Phone size={24} />, title: 'Call Us', lines: ['0334-1944963', '0313-9071373'], link: 'tel:03341944963', color: '#EBF5FF' },
  { icon: <MessageCircle size={24} />, title: 'WhatsApp', lines: ['0334-1944963', 'Quick Response'], link: 'https://wa.me/923341944963', color: '#E8F5E9' },
  { icon: <Mail size={24} />, title: 'Email Us', lines: ['abdulwasaymalik757', '@gmail.com'], link: 'mailto:abdulwasaymalik757@gmail.com', color: '#FFF3E0' },
  { icon: <MapPin size={24} />, title: 'Visit Us', lines: ['New Gudwal', 'Wah Cantt, Pakistan'], link: '#', color: '#F3E5F5' },
];

export default function ContactContent() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  return (
    <>
      <main>
        <PageHero title="CONTACT US" subtitle="We're Here to Help You" breadcrumb="Contact Us" />

        {/* Contact Cards */}
        <section className={styles.cardsSection}>
          <div className={`container ${styles.cardsGrid}`}>
            {contactCards.map((card, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <motion.a
                  href={card.link}
                  target={card.link.startsWith('http') ? '_blank' : undefined}
                  rel={card.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={styles.contactCard}
                  whileHover={{ y: -8, boxShadow: '0 12px 40px rgba(0,0,0,0.12)' }}
                >
                  <div className={styles.cardIcon} style={{ background: card.color }}>
                    {card.icon}
                  </div>
                  <h3>{card.title}</h3>
                  {card.lines.map((line, li) => (
                    <p key={li}>{line}</p>
                  ))}
                </motion.a>
              </AnimatedSection>
            ))}
          </div>
        </section>

        {/* Contact Form + Map */}
        <section className={`section ${styles.formSection}`}>
          <div className={`container ${styles.formGrid}`}>
            <AnimatedSection>
              <div className={styles.formWrapper}>
                <h2>Send Us a <span>Message</span></h2>
                <div className="gold-line"></div>
                <p className={styles.formDesc}>Fill out the form below and we&apos;ll get back to you as soon as possible.</p>

                {submitted && (
                  <motion.div
                    className={styles.successMsg}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <CheckCircle size={20} /> Thank you! We&apos;ll contact you soon.
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="contact-name"><User size={14} /> Full Name *</label>
                      <input id="contact-name" name="name" type="text" placeholder="Your Name" value={formData.name} onChange={handleChange} className={errors.name ? styles.inputError : ''} />
                      {errors.name && <span className={styles.error}>{errors.name}</span>}
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="contact-email"><AtSign size={14} /> Email *</label>
                      <input id="contact-email" name="email" type="email" placeholder="your@email.com" value={formData.email} onChange={handleChange} className={errors.email ? styles.inputError : ''} />
                      {errors.email && <span className={styles.error}>{errors.email}</span>}
                    </div>
                  </div>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="contact-phone"><Phone size={14} /> Phone *</label>
                      <input id="contact-phone" name="phone" type="tel" placeholder="03XX-XXXXXXX" value={formData.phone} onChange={handleChange} className={errors.phone ? styles.inputError : ''} />
                      {errors.phone && <span className={styles.error}>{errors.phone}</span>}
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="contact-service">Service Type</label>
                      <select id="contact-service" name="service" value={formData.service} onChange={handleChange}>
                        <option value="">Select a service</option>
                        <option value="family">Family Tour</option>
                        <option value="wedding">Wedding Transport</option>
                        <option value="corporate">Corporate Trip</option>
                        <option value="school">School/College Tour</option>
                        <option value="airport">Airport Pick & Drop</option>
                        <option value="outstation">Outstation Travel</option>
                      </select>
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-message"><MessageCircle size={14} /> Message *</label>
                    <textarea id="contact-message" name="message" rows={5} placeholder="Tell us about your trip..." value={formData.message} onChange={handleChange} className={errors.message ? styles.inputError : ''}></textarea>
                    {errors.message && <span className={styles.error}>{errors.message}</span>}
                  </div>
                  <motion.button
                    type="submit"
                    className={styles.submitBtn}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Send size={18} /> Send Message
                  </motion.button>
                </form>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className={styles.mapWrapper}>
                <h3>Find Us</h3>
                <div className="gold-line"></div>
                <div className={styles.mapPlaceholder}>
                  <MapPin size={40} />
                  <h4>New Gudwal, Wah Cantt</h4>
                  <p>Pakistan</p>
                </div>
                <div className={styles.hours}>
                  <Clock size={18} />
                  <div>
                    <h4>Working Hours</h4>
                    <p>24/7 — Available All Days</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>
    </>
  );
}

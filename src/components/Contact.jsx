import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiSend, FiLinkedin, FiCheckCircle } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import cv from '../data/cv.json';
import TiltCard from './TiltCard';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Kirim via WhatsApp dengan template pesan
    const waText = `Hi Achmad,%0A%0AName: ${encodeURIComponent(form.name)}%0AEmail: ${encodeURIComponent(form.email)}%0A%0AMessage:%0A${encodeURIComponent(form.message)}`;
    window.open(`${cv.profile.waLink}?text=${waText}`, '_blank');
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', email: '', message: '' });
    }, 3000);
  };

  const waHref = `${cv.profile.waLink}?text=${encodeURIComponent(cv.profile.waMessage)}`;

  const contactItems = [
    {
      icon: FaWhatsapp,
      label: 'WhatsApp',
      value: '+62 858-9319-1943',
      href: waHref,
      color: 'from-green-500 to-emerald-500',
      hover: 'hover:bg-green-500/20',
    },
    {
      icon: FiMail,
      label: 'Email',
      value: cv.profile.email,
      href: `mailto:${cv.profile.email}`,
      color: 'from-accent to-accent2',
      hover: 'hover:bg-accent2/20',
    },
    {
      icon: FiLinkedin,
      label: 'LinkedIn',
      value: 'achmad-fauzy',
      href: cv.profile.linkedin,
      color: 'from-blue-500 to-accent',
      hover: 'hover:bg-blue-500/20',
    },
    {
      icon: FiMapPin,
      label: 'Location',
      value: cv.profile.location,
      href: null,
      color: 'from-accent3 to-accent2',
      hover: '',
    },
  ];

  return (
    <section id="contact" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14 sm:mb-20"
        >
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">
            Contact
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display mb-4">
            <span className="text-white">Let's </span>
            <span className="text-gradient">Collaborate</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent via-accent2 to-accent3 mx-auto rounded-full" />
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm sm:text-base">
            Have a project or want to discuss an opportunity? Drop me a message — I reply within 24 hours.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {contactItems.map((c, i) => {
              const Wrapper = c.href ? 'a' : 'div';
              return (
                <TiltCard key={i} intensity={6} className="rounded-2xl">
                  <Wrapper
                    {...(c.href
                      ? {
                          href: c.href,
                          target: c.href.startsWith('http') ? '_blank' : undefined,
                          rel: 'noreferrer',
                        }
                      : {})}
                    className={`glass-strong rounded-2xl p-5 flex items-center gap-4 ${c.hover} transition group`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition`}
                    >
                      <c.icon size={20} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-gray-500 uppercase tracking-wider">
                        {c.label}
                      </p>
                      <p className="text-white font-medium text-sm sm:text-base truncate">
                        {c.value}
                      </p>
                    </div>
                  </Wrapper>
                </TiltCard>
              );
            })}

            <div className="hidden md:block glass-strong rounded-2xl p-5 relative overflow-hidden">
              <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-gradient-to-br from-green-500 to-accent opacity-20 blur-2xl" />
              <p className="text-sm text-gray-400 leading-relaxed relative">
                Prefer instant chat? Tap the WhatsApp card above — it opens with a pre-filled message.
                I am open to opportunities as Systems Analyst, Business Analyst, or Full Stack Developer.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <TiltCard intensity={5} className="rounded-3xl">
              <form
                onSubmit={handleSubmit}
                className="glass-strong rounded-3xl p-6 sm:p-8 space-y-4"
              >
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-secondary/70 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 transition text-sm"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-secondary/70 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 transition text-sm"
                />
                <textarea
                  rows="4"
                  placeholder="Your Message"
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-secondary/70 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 transition resize-none text-sm"
                />
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white font-semibold flex items-center justify-center gap-2 shadow-xl shadow-green-500/30 hover:shadow-green-500/50 transition"
                >
                  {sent ? (
                    <>
                      <FiCheckCircle /> Opening WhatsApp...
                    </>
                  ) : (
                    <>
                      <FaWhatsapp size={18} /> Send via WhatsApp
                    </>
                  )}
                </motion.button>
                <p className="text-[11px] text-gray-500 text-center">
                  Form akan membuka WhatsApp dengan pesan terisi otomatis
                </p>
              </form>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
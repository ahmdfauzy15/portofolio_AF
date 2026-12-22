import { motion } from 'framer-motion';
import { FiLinkedin, FiMail, FiArrowDown, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import cv from '../data/cv.json';
import HeroPhoto from './HeroPhoto';

export default function Hero() {
  const waHref = `${cv.profile.waLink}?text=${encodeURIComponent(cv.profile.waMessage)}`;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-12 items-center w-full">
        {/* ============ LEFT: TEXT ============ */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs sm:text-sm text-accent2 font-medium mb-5"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Open to new opportunities
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black font-display leading-[1.05] mb-4">
            <span className="block text-white">Achmad</span>
            <span className="block shimmer">Fauzy</span>
          </h1>

          <div className="flex flex-wrap gap-2 mb-6">
            <span className="px-3 py-1 rounded-full text-xs sm:text-sm bg-accent/15 text-accent2 border border-accent/30 font-medium">
              {cv.profile.role}
            </span>
            <span className="px-3 py-1 rounded-full text-xs sm:text-sm bg-accent3/15 text-accent3 border border-accent3/30 font-medium">
              {cv.profile.role2}
            </span>
          </div>

          <p className="text-gray-300 max-w-xl mb-8 leading-relaxed text-sm sm:text-base">
            {cv.profile.tagline}
          </p>

          {/* Value props */}
          <div className="grid grid-cols-3 gap-3 mb-8 max-w-lg">
            {[
              { value: '4+', label: 'Years Experience' },
              { value: '10+', label: 'Projects Delivered' },
              { value: '3.76', label: 'CGPA / 4.00' },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="glass rounded-xl p-3 text-center"
              >
                <p className="text-lg sm:text-2xl font-black text-gradient">{s.value}</p>
                <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5 leading-tight">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 mb-8">
            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white font-semibold shadow-xl shadow-green-500/30 hover:shadow-green-500/60 transition text-sm sm:text-base flex items-center gap-2"
            >
              <FaWhatsapp size={18} />
              Chat on WhatsApp
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="px-6 py-3 rounded-full glass-strong text-white font-semibold hover:border-accent/50 transition text-sm sm:text-base"
            >
              Explore My Work
            </motion.a>
          </div>

          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex gap-3">
              <motion.a
                whileHover={{ y: -4, scale: 1.1 }}
                href={cv.profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-xl glass flex items-center justify-center text-gray-300 hover:text-white hover:bg-accent/25 transition"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={18} />
              </motion.a>
              <motion.a
                whileHover={{ y: -4, scale: 1.1 }}
                href={`mailto:${cv.profile.email}`}
                className="w-11 h-11 rounded-xl glass flex items-center justify-center text-gray-300 hover:text-white hover:bg-accent2/25 transition"
                aria-label="Email"
              >
                <FiMail size={18} />
              </motion.a>
              <motion.a
                whileHover={{ y: -4, scale: 1.1 }}
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-xl glass flex items-center justify-center text-gray-300 hover:text-white hover:bg-green-500/30 transition"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={18} />
              </motion.a>
            </div>
            <div className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-500">
              <FiMapPin size={14} />
              {cv.profile.location}
            </div>
          </div>
        </motion.div>

        {/* ============ RIGHT: MULTIVERSE PORTAL PHOTO ============ */}
        <HeroPhoto />
      </div>

      <motion.a
        href="#about"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-500 hover:text-accent transition"
        aria-label="Scroll down"
      >
        <FiArrowDown size={26} />
      </motion.a>
    </section>
  );
}
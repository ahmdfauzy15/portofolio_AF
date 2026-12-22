import { motion } from 'framer-motion';
import {
  FiLinkedin,
  FiMail,
  FiArrowUp,
  FiArrowRight,
  FiHome,
  FiUser,
  FiBriefcase,
  FiCode,
  FiFolder,
  FiMessageCircle,
} from 'react-icons/fi';
import { FaWhatsapp, FaGithub } from 'react-icons/fa';
import cv from '../data/cv.json';

const quickLinks = [
  { name: 'Home', href: '#home', icon: FiHome },
  { name: 'About', href: '#about', icon: FiUser },
  { name: 'Experience', href: '#experience', icon: FiBriefcase },
  { name: 'Skills', href: '#skills', icon: FiCode },
  { name: 'Projects', href: '#projects', icon: FiFolder },
  { name: 'Contact', href: '#contact', icon: FiMessageCircle },
];

const socials = [
  {
    icon: FaWhatsapp,
    href: null, // filled dynamically
    label: 'WhatsApp',
    hover: 'hover:bg-green-500/20 hover:border-green-500/50 hover:text-green-400',
    glow: 'group-hover:shadow-green-500/30',
  },
  {
    icon: FaGithub,
    href: cv.profile.github,
    label: 'GitHub',
    hover: 'hover:bg-gray-500/20 hover:border-gray-400/50 hover:text-white',
    glow: 'group-hover:shadow-gray-400/30',
  },
  {
    icon: FiLinkedin,
    href: cv.profile.linkedin,
    label: 'LinkedIn',
    hover: 'hover:bg-blue-500/20 hover:border-blue-500/50 hover:text-blue-400',
    glow: 'group-hover:shadow-blue-500/30',
  },
  {
    icon: FiMail,
    href: `mailto:${cv.profile.email}`,
    label: 'Email',
    hover: 'hover:bg-accent2/20 hover:border-accent2/50 hover:text-accent2',
    glow: 'group-hover:shadow-accent2/30',
  },
];

export default function Footer() {
  const waHref = `${cv.profile.waLink}?text=${encodeURIComponent(cv.profile.waMessage)}`;

  return (
    <footer className="relative overflow-hidden pt-20 pb-8 mt-10">
      {/* ===== ANIMATED TOP BORDER ===== */}
      <div className="absolute top-0 left-0 right-0 h-[2px] overflow-hidden">
        <motion.div
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="h-full w-1/2 bg-gradient-to-r from-transparent via-accent2 to-transparent"
        />
      </div>

      {/* ===== BACKGROUND DECORATION ===== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-accent/10 blur-3xl animate-blob" />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-accent3/10 blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-accent2/5 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative">
        {/* ===== MAIN GRID: 3 COL ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 mb-10">
          {/* ===== LEFT: BRAND (col 1-4) ===== */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4"
          >
            {/* Logo + name */}
            <a href="#home" className="flex items-center gap-3 mb-4 group w-fit">
              <div className="w-11 h-11 rounded-xl p-[2px] bg-gradient-to-br from-accent via-accent2 to-accent3 shadow-lg shadow-accent/30 group-hover:scale-105 transition">
                <div className="w-full h-full rounded-[10px] bg-secondary overflow-hidden">
                  <img
                    src={cv.profile.photo}
                    alt={cv.profile.name}
                    onError={(e) => {
                      e.currentTarget.src = `https://ui-avatars.com/api/?name=Achmad+Fauzy&background=6366f1&color=fff&size=128&bold=true`;
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div>
                <p className="text-base sm:text-lg font-bold font-display leading-tight">
                  <span className="text-white">Achmad </span>
                  <span className="text-gradient">Fauzy</span>
                </p>
                <p className="text-[11px] sm:text-xs text-gray-500">
                  {cv.profile.role}
                </p>
              </div>
            </a>

            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-5 max-w-sm">
              {cv.profile.tagline}
            </p>

            {/* Availability pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-[11px] sm:text-xs text-accent2 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Available for opportunities
            </div>
          </motion.div>

          {/* ===== MIDDLE: QUICK LINKS (col 5-8) ===== */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-4"
          >
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-4 h-[2px] bg-gradient-to-r from-accent to-accent3 rounded-full" />
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {quickLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.04 }}
                  className="group flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs sm:text-sm text-gray-400 hover:text-white hover:bg-white/5 transition"
                >
                  <link.icon
                    size={14}
                    className="text-gray-500 group-hover:text-accent2 transition"
                  />
                  <span className="truncate">{link.name}</span>
                  <FiArrowRight
                    size={12}
                    className="ml-auto opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-accent2 transition"
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* ===== RIGHT: SOCIAL + CTA (col 9-12) ===== */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-4"
          >
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-4 h-[2px] bg-gradient-to-r from-accent2 to-accent3 rounded-full" />
              Let's Connect
            </h4>

            {/* Social icons */}
            <div className="flex items-center gap-2.5 mb-5">
              {socials.map((s, i) => {
                const href = s.label === 'WhatsApp' ? waHref : s.href;
                return (
                  <motion.a
                    key={s.label}
                    href={href}
                    target={href?.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 + i * 0.05 }}
                    whileHover={{ y: -4, scale: 1.08 }}
                    className={`group w-11 h-11 rounded-xl glass border border-white/10 flex items-center justify-center text-gray-400 transition-all duration-300 ${s.hover} shadow-lg ${s.glow}`}
                    aria-label={s.label}
                  >
                    <s.icon size={17} />
                  </motion.a>
                );
              })}
            </div>

            {/* CTA button */}
            <motion.a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-accent via-accent2 to-accent3 text-white text-xs sm:text-sm font-semibold shadow-xl shadow-accent/30 hover:shadow-accent/50 transition w-full sm:w-auto justify-center"
            >
              <FaWhatsapp size={15} />
              Start a Conversation
              <FiArrowRight size={14} />
            </motion.a>
          </motion.div>
        </div>

        {/* ===== BOTTOM BAR ===== */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] sm:text-xs text-gray-500 text-center sm:text-left">
            © {new Date().getFullYear()}{' '}
            <span className="text-gradient font-semibold">{cv.profile.name}</span>. All rights
            reserved.
          </p>

          <p className="text-[11px] sm:text-xs text-gray-600 text-center sm:text-right">
            Designed & built with React + Tailwind CSS
          </p>
        </div>

        {/* ===== BACK TO TOP FLOATING ===== */}
        <motion.a
          href="#home"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          whileHover={{ y: -4, scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-gradient-to-br from-accent via-accent2 to-accent3 flex items-center justify-center text-white shadow-2xl shadow-accent/40 hover:shadow-accent/60 transition"
          aria-label="Back to top"
        >
          <FiArrowUp size={20} />
        </motion.a>
      </div>
    </footer>
  );
}
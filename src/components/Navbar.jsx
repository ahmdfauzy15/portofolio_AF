import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import cv from '../data/cv.json';

const links = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Education', href: '#education' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const waHref = `${cv.profile.waLink}?text=${encodeURIComponent(cv.profile.waMessage)}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-strong py-3 shadow-2xl shadow-accent/10'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo with photo */}
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl p-[2px] bg-gradient-to-br from-accent via-accent2 to-accent3 shadow-lg shadow-accent/30 group-hover:scale-105 transition">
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
          <span className="hidden sm:inline text-base sm:text-lg font-bold font-display">
            <span className="text-white">Achmad </span>
            <span className="text-gradient">Fauzy</span>
          </span>
        </a>

        {/* Desktop */}
        <ul className="hidden lg:flex items-center gap-7">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="relative text-sm font-medium text-gray-300 hover:text-white transition group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-accent via-accent2 to-accent3 group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA — WhatsApp */}
        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm font-semibold shadow-lg shadow-green-500/30 hover:shadow-green-500/50 transition"
        >
          <FaWhatsapp size={16} />
          Hire Me
        </a>

        {/* Mobile button */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-2xl text-white z-50 w-10 h-10 rounded-lg glass flex items-center justify-center"
          aria-label="Menu"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-strong mt-3 mx-3 sm:mx-4 rounded-2xl overflow-hidden"
          >
            <ul className="flex flex-col p-4 gap-1">
              {links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-3 rounded-xl text-gray-300 hover:bg-accent/20 hover:text-white transition"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold"
                >
                  <FaWhatsapp size={18} />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
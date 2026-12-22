import { motion } from 'framer-motion';
import { FiCode, FiBriefcase, FiAward, FiTrendingUp } from 'react-icons/fi';
import cv from '../data/cv.json';
import TiltCard from './TiltCard';

const icons = [FiAward, FiCode, FiBriefcase, FiTrendingUp];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14 sm:mb-20"
        >
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">
            About Me
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display mb-4">
            <span className="text-white">Get to </span>
            <span className="text-gradient">Know Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent via-accent2 to-accent3 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <TiltCard intensity={6} className="rounded-3xl">
              <div className="glass-strong rounded-3xl p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-5 text-white">
                  {cv.about.heading}
                </h3>
                {cv.about.paragraphs.map((p, i) => (
                  <p key={i} className="text-gray-400 leading-relaxed mb-4 text-sm sm:text-base">
                    {p}
                  </p>
                ))}
                <div className="mt-6 space-y-2">
                  {cv.about.highlights.map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-3 text-sm text-gray-300"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-accent to-accent3 flex-shrink-0" />
                      {h}
                    </motion.div>
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 grid grid-cols-2 gap-4"
          >
            {cv.stats.map((s, i) => {
              const Icon = icons[i % icons.length];
              return (
                <TiltCard key={i} intensity={10} className="rounded-2xl">
                  <div className="glass-strong rounded-2xl p-5 text-center h-full">
                    <div className="w-11 h-11 mx-auto rounded-xl bg-gradient-to-br from-accent to-accent3 flex items-center justify-center text-white mb-3">
                      <Icon size={20} />
                    </div>
                    <p className="text-2xl sm:text-3xl font-black text-white">
                      {s.value}
                      <span className="text-sm text-accent2">{s.suffix}</span>
                    </p>
                    <p className="text-xs sm:text-sm text-gray-400 mt-1">{s.label}</p>
                  </div>
                </TiltCard>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
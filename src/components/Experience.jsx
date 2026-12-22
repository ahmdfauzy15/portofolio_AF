import { motion } from 'framer-motion';
import { FiMapPin, FiCalendar, FiBriefcase, FiCheckCircle } from 'react-icons/fi';
import cv from '../data/cv.json';
import TiltCard from './TiltCard';

const typeConfig = {
  Contract: {
    gradient: 'from-accent to-accent2',
    ring: 'ring-accent/30',
    text: 'text-accent2',
    bg: 'bg-accent/10',
  },
  Intern: {
    gradient: 'from-accent4 to-accent',
    ring: 'ring-accent4/30',
    text: 'text-accent4',
    bg: 'bg-accent4/10',
  },
  Project: {
    gradient: 'from-accent3 to-accent2',
    ring: 'ring-accent3/30',
    text: 'text-accent3',
    bg: 'bg-accent3/10',
  },
};

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* ===== HEADER ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14 sm:mb-20"
        >
          <p className="text-accent text-xs sm:text-sm font-semibold tracking-widest uppercase mb-3">
            Experience
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display mb-4">
            <span className="text-white">Career </span>
            <span className="text-gradient">Journey</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent via-accent2 to-accent3 mx-auto rounded-full" />
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm sm:text-base">
            4+ years of building, analyzing, and shipping impactful digital solutions
          </p>
        </motion.div>

        {/* ===== TIMELINE (VERTICAL, CLEAN) ===== */}
        <div className="relative">
          {/* Animated vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            style={{ originY: 0 }}
            className="absolute left-4 sm:left-6 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent via-accent2 to-accent3 opacity-40"
          />

          <div className="space-y-6 sm:space-y-8">
            {cv.experience.map((exp, i) => {
              const cfg = typeConfig[exp.type] || typeConfig.Contract;
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                  className="relative"
                >
                  {/* ===== DESKTOP: alternating left/right ===== */}
                  {/* ===== MOBILE: all right of timeline ===== */}
                  <div className="grid md:grid-cols-2 gap-6 md:gap-12 items-start">
                    {/* Dot on timeline */}
                    <div
                      className={`absolute left-4 sm:left-6 md:left-1/2 top-6 -translate-x-1/2 z-10 ${
                        isLeft ? '' : ''
                      }`}
                    >
                      <span className="relative flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5">
                        <span
                          className={`absolute inset-0 rounded-full bg-gradient-to-r ${cfg.gradient} opacity-40 animate-ping`}
                        />
                        <span
                          className={`relative w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-gradient-to-r ${cfg.gradient} ring-4 ring-primary shadow-lg`}
                        />
                      </span>
                    </div>

                    {/* Card — left side on desktop for even, right side for odd */}
                    <div
                      className={`pl-12 sm:pl-16 md:pl-0 ${
                        isLeft
                          ? 'md:col-start-1 md:pr-2'
                          : 'md:col-start-2 md:pl-2'
                      }`}
                    >
                      <TiltCard intensity={5} className="rounded-2xl">
                        <div className="glass-strong rounded-2xl p-5 sm:p-6 hover:border-accent/40 transition group relative overflow-hidden">
                          {/* Gradient accent bar top */}
                          <div
                            className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cfg.gradient} opacity-80`}
                          />

                          {/* Header row */}
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-bold text-white bg-gradient-to-r ${cfg.gradient} shadow-sm`}
                            >
                              <FiBriefcase size={11} />
                              {exp.type}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs text-gray-400 font-medium">
                              <FiCalendar size={11} />
                              {exp.period}
                            </span>
                          </div>

                          {/* Role */}
                          <h3 className="text-base sm:text-lg md:text-xl font-bold text-white leading-snug mb-1 group-hover:text-accent2 transition">
                            {exp.role}
                          </h3>

                          {/* Company */}
                          <p
                            className={`font-semibold text-sm sm:text-base mb-1 ${cfg.text}`}
                          >
                            {exp.company}
                          </p>

                          {/* Location */}
                          <p className="flex items-center gap-1 text-[11px] sm:text-xs text-gray-500 mb-4">
                            <FiMapPin size={11} />
                            {exp.location}
                          </p>

                          {/* Divider */}
                          <div className="h-px bg-gradient-to-r from-white/10 via-white/5 to-transparent mb-4" />

                          {/* Bullet points */}
                          <ul className="space-y-2">
                            {exp.points.map((p, j) => (
                              <motion.li
                                key={j}
                                initial={{ opacity: 0, x: -8 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 + j * 0.03 }}
                                className="flex gap-2 text-xs sm:text-sm text-gray-400 leading-relaxed"
                              >
                                <FiCheckCircle
                                  className={`${cfg.text} mt-0.5 flex-shrink-0`}
                                  size={13}
                                />
                                <span>{p}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </TiltCard>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* End cap dot */}
          <div className="absolute left-4 sm:left-6 md:left-1/2 -translate-x-1/2 bottom-0">
            <span className="w-3 h-3 rounded-full bg-gradient-to-r from-accent to-accent3 ring-4 ring-primary shadow-lg block" />
          </div>
        </div>
      </div>
    </section>
  );
}
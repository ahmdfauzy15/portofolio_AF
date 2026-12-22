import { motion } from 'framer-motion';
import { FiExternalLink, FiArrowUpRight } from 'react-icons/fi';
import cv from '../data/cv.json';
import TiltCard from './TiltCard';

export default function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Decorative bg glow */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-accent3/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14 sm:mb-20"
        >
          <p className="text-accent text-xs sm:text-sm font-semibold tracking-widest uppercase mb-3">
            Projects
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display mb-4">
            <span className="text-white">Selected </span>
            <span className="text-gradient">Work</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent via-accent2 to-accent3 mx-auto rounded-full" />
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm sm:text-base">
            Real-world projects delivered across banking, media, healthcare, and education
          </p>
        </motion.div>

        {/* ===== GRID — auto-rows-fr = semua row equal height ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 auto-rows-fr items-stretch">
          {cv.projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="h-full w-full"
            >
              <TiltCard intensity={8} className="rounded-2xl h-full w-full">
                <div className="glass-strong rounded-2xl overflow-hidden group h-full flex flex-col relative">
                  {/* ===== IMAGE (fixed aspect) ===== */}
                  <div className="relative h-44 sm:h-48 overflow-hidden flex-shrink-0">
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />

                    {/* Link button */}
                    <a
                      href={p.link}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-primary/80 backdrop-blur flex items-center justify-center text-white hover:bg-accent transition opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300"
                      aria-label={`Open ${p.title}`}
                    >
                      <FiExternalLink size={16} />
                    </a>

                    {/* Subtitle badge */}
                    <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-primary/80 backdrop-blur text-[11px] sm:text-xs text-accent2 font-medium border border-accent/30 max-w-[80%] truncate">
                      {p.subtitle}
                    </div>
                  </div>

                  {/* ===== CONTENT (flex-1) ===== */}
                  <div className="p-5 flex-1 flex flex-col">
                    {/* Title — fixed line clamp */}
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-accent2 transition mb-2 line-clamp-2 min-h-[3rem]">
                      {p.title}
                    </h3>

                    {/* Description — fixed line clamp + flex-1 */}
                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-4 flex-1 line-clamp-3">
                      {p.description}
                    </p>

                    {/* Tags — always at bottom */}
                    <div className="flex flex-wrap gap-1.5 mt-auto pt-2 border-t border-white/5">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-1 text-[10px] sm:text-xs rounded-md bg-accent/10 text-accent2 border border-accent/20"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Hover top bar */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent via-accent2 to-accent3 opacity-0 group-hover:opacity-100 transition duration-500" />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* ===== CTA bottom ===== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href={cv.profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-strong text-white font-semibold hover:border-accent/50 transition group"
          >
            See more on LinkedIn
            <FiArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
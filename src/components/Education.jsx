import { motion } from 'framer-motion';
import { FiBookOpen, FiAward } from 'react-icons/fi';
import cv from '../data/cv.json';
import TiltCard from './TiltCard';

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-28 relative">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14 sm:mb-20"
        >
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">
            Education
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display mb-4">
            <span className="text-gradient">Academic Background</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent via-accent2 to-accent3 mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-8">
          {cv.education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <TiltCard intensity={5} className="rounded-3xl">
                <div className="glass-strong rounded-3xl p-6 sm:p-8 relative overflow-hidden">
                  <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-gradient-to-br from-accent to-accent3 opacity-10 blur-2xl" />
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent via-accent2 to-accent3 flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-accent/30">
                      <FiBookOpen size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="px-2.5 py-0.5 rounded-full text-xs bg-accent/20 text-accent2 border border-accent/30">
                          {edu.period}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-xs bg-accent3/20 text-accent3 border border-accent3/30 font-semibold">
                          {edu.gpa}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white">{edu.degree}</h3>
                      <p className="text-accent2 font-medium mb-4">{edu.school}</p>
                      <div className="space-y-2">
                        {edu.achievements.map((a, j) => (
                          <div key={j} className="flex items-start gap-2 text-sm text-gray-400">
                            <FiAward className="text-accent3 mt-0.5 flex-shrink-0" size={14} />
                            {a}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
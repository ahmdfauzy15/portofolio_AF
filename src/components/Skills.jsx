import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiCpu,
  FiDatabase,
  FiCode,
  FiSmartphone,
  FiBarChart2,
  FiGlobe,
  FiUsers,
  FiLayers,
} from 'react-icons/fi';
import cv from '../data/cv.json';
import TiltCard from './TiltCard';

const gradients = [
  'from-cyan-400 to-blue-500',
  'from-purple-400 to-pink-500',
  'from-orange-400 to-red-500',
  'from-green-400 to-emerald-600',
  'from-yellow-400 to-amber-500',
  'from-indigo-400 to-violet-500',
  'from-pink-400 to-rose-500',
  'from-teal-400 to-cyan-500',
  'from-blue-400 to-indigo-500',
];

/* ============================================================
   SKILL BAR
   ============================================================ */
function SkillBar({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group w-full"
    >
      <div className="flex justify-between items-center mb-1.5 gap-2">
        <span className="text-xs sm:text-sm font-medium text-gray-200 truncate flex items-center gap-1.5">
          <span
            className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${
              gradients[index % gradients.length]
            } flex-shrink-0`}
          />
          {skill.name}
        </span>
        <span className="text-xs font-bold text-accent2 flex-shrink-0 tabular-nums">
          {skill.level}%
        </span>
      </div>

      <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.2 + index * 0.05, ease: 'easeOut' }}
          className={`relative h-full rounded-full bg-gradient-to-r ${
            gradients[index % gradients.length]
          } shadow-lg`}
        >
          <div className="absolute inset-0 rounded-full overflow-hidden">
            <motion.div
              animate={{ x: ['-100%', '200%'] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                repeatDelay: 1.5,
                ease: 'easeInOut',
                delay: index * 0.15,
              }}
              className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ============================================================
   CIRCULAR SKILL
   ============================================================ */
function CircularSkill({ skill, index, color }) {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (skill.level / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12, type: 'spring', stiffness: 150 }}
      className="flex flex-col items-center gap-1.5 group"
    >
      <div className="relative w-[60px] h-[60px] sm:w-[68px] sm:h-[68px]">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
          <circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="6"
          />
          <motion.circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            stroke={`url(#grad-${index})`}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.3 + index * 0.15, ease: 'easeOut' }}
            style={{ filter: 'drop-shadow(0 0 6px rgba(168,85,247,0.6))' }}
          />
          <defs>
            <linearGradient id={`grad-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={color[0]} />
              <stop offset="100%" stopColor={color[1]} />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[11px] sm:text-xs font-black text-white tabular-nums">
            {skill.level}%
          </span>
        </div>
        <div
          className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition duration-500 blur-xl"
          style={{ background: `radial-gradient(circle, ${color[0]}40, transparent 70%)` }}
        />
      </div>
      <p className="text-[9px] sm:text-[10px] font-medium text-gray-300 text-center leading-tight max-w-[70px] line-clamp-2">
        {skill.name}
      </p>
    </motion.div>
  );
}

/* ============================================================
   TAG CHIP
   ============================================================ */
function TagChip({ item, color = 'accent', index = 0 }) {
  const colorMap = {
    accent: 'bg-accent/15 text-accent2 border-accent/30 hover:bg-accent/25',
    accent2: 'bg-accent2/15 text-accent2 border-accent2/30 hover:bg-accent2/25',
    accent3: 'bg-accent3/15 text-accent3 border-accent3/30 hover:bg-accent3/25',
    accent4: 'bg-accent4/15 text-accent4 border-accent4/30 hover:bg-accent4/25',
  };
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.02 }}
      whileHover={{ scale: 1.08, y: -2 }}
      className={`px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-medium border transition cursor-default ${colorMap[color]}`}
    >
      {item}
    </motion.span>
  );
}

/* ============================================================
   SUB-SECTION (dalam satu kotak besar)
   ============================================================ */
function SubSection({ icon: Icon, title, badge, color, children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay, duration: 0.6 }}
      className="relative"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-white flex-shrink-0 shadow-lg`}
        >
          <Icon size={18} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
            {title}
          </h3>
          {badge && (
            <p className="text-[10px] sm:text-xs text-gray-500 mt-0.5">
              {badge}
            </p>
          )}
        </div>
      </div>

      {/* Content */}
      <div>{children}</div>
    </motion.div>
  );
}

/* ============================================================
   MAIN SECTION — UNIFIED BENTO BOX
   ============================================================ */
export default function Skills() {
  const { skills } = cv;

  return (
    <section id="skills" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(18)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-accent2/40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        {/* ===== HEADER ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14 sm:mb-20"
        >
          <p className="text-accent text-xs sm:text-sm font-semibold tracking-widest uppercase mb-3">
            Skills
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display mb-4">
            <span className="text-white">Technical </span>
            <span className="text-gradient">Expertise</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent via-accent2 to-accent3 mx-auto rounded-full" />
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm sm:text-base">
            A complete toolkit for building, analyzing, and shipping modern digital products
          </p>
        </motion.div>

        {/* ===== ONE BIG UNIFIED CARD ===== */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <TiltCard intensity={3} className="rounded-3xl">
            <div className="glass-strong rounded-3xl p-5 sm:p-8 md:p-10 relative overflow-hidden">
              {/* Decorative corner glows */}
              <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-accent3/10 blur-3xl pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent2/5 blur-3xl pointer-events-none" />

              {/* Gradient top bar */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent via-accent2 to-accent3" />

              <div className="relative space-y-8 sm:space-y-10">
                {/* ===== WEB PROGRAMMING ===== */}
                <div>
                  <div className="flex items-center gap-3 mb-5 sm:mb-6">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-accent to-accent4 flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-accent/30">
                      <FiCode size={20} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl font-bold text-white">
                        Web Programming
                      </h3>
                      <p className="text-[11px] sm:text-xs text-gray-500">
                        Core stack — frontend & backend
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-accent/15 text-accent2 border border-accent/30 text-[10px] sm:text-xs font-bold flex-shrink-0">
                      {skills.webProgramming.length} skills
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                    {skills.webProgramming.map((s, i) => (
                      <SkillBar key={s.name} skill={s} index={i} />
                    ))}
                  </div>
                </div>

                {/* DIVIDER */}
                <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                {/* ===== AI + DATA + ANDROID (3 col dalam satu row) ===== */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                  {/* AI Integration */}
                  <SubSection
                    icon={FiCpu}
                    title="AI Integration"
                    badge="LLM • RAG • NLP"
                    color="from-accent2 to-accent3"
                    delay={0}
                  >
                    <div className="grid grid-cols-3 gap-2 justify-items-center">
                      {skills.aiIntegration.map((s, i) => (
                        <CircularSkill
                          key={s.name}
                          skill={s}
                          index={i}
                          color={[
                            ['#a855f7', '#ec4899'],
                            ['#06b6d4', '#6366f1'],
                            ['#ec4899', '#a855f7'],
                          ][i % 3]}
                        />
                      ))}
                    </div>
                  </SubSection>

                  {/* Data Analyst */}
                  <SubSection
                    icon={FiBarChart2}
                    title="Data Analyst"
                    badge="Insights & Reporting"
                    color="from-accent4 to-accent"
                    delay={0.1}
                  >
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {skills.dataAnalyst.map((item, i) => (
                        <TagChip key={item} item={item} color="accent4" index={i} />
                      ))}
                    </div>
                  </SubSection>

                  {/* Android */}
                  <SubSection
                    icon={FiSmartphone}
                    title="Android"
                    badge="Mobile Development"
                    color="from-accent3 to-accent"
                    delay={0.2}
                  >
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {skills.android.map((item, i) => (
                        <TagChip key={item} item={item} color="accent3" index={i} />
                      ))}
                    </div>
                  </SubSection>
                </div>

                {/* DIVIDER */}
                <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                {/* ===== DATABASE + SOFTWARE + SOFT SKILLS + LANGUAGES (4 col dalam satu row) ===== */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                  {/* Database */}
                  <SubSection
                    icon={FiDatabase}
                    title="Database"
                    badge="Storage & Streaming"
                    color="from-accent to-accent2"
                    delay={0}
                  >
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {skills.database.map((item, i) => (
                        <TagChip key={item} item={item} color="accent" index={i} />
                      ))}
                    </div>
                  </SubSection>

                  {/* Software */}
                  <SubSection
                    icon={FiLayers}
                    title="Software"
                    badge="Tools & DevOps"
                    color="from-accent2 to-accent3"
                    delay={0.1}
                  >
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {skills.software.map((item, i) => (
                        <TagChip key={item} item={item} color="accent2" index={i} />
                      ))}
                    </div>
                  </SubSection>

                  {/* Soft Skills */}
                  <SubSection
                    icon={FiUsers}
                    title="Soft Skills"
                    badge="Human Skills"
                    color="from-accent3 to-accent4"
                    delay={0.2}
                  >
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {skills.softSkills.map((item, i) => (
                        <TagChip key={item} item={item} color="accent3" index={i} />
                      ))}
                    </div>
                  </SubSection>

                  {/* Languages */}
                  <SubSection
                    icon={FiGlobe}
                    title="Languages"
                    badge="Communication"
                    color="from-accent4 to-accent"
                    delay={0.3}
                  >
                    <div className="space-y-2.5">
                      {skills.languages.map((l, i) => (
                        <motion.div
                          key={l.name}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.4 + i * 0.1 }}
                          className="flex items-center justify-between text-xs sm:text-sm gap-2"
                        >
                          <span className="text-gray-300 truncate">{l.name}</span>
                          <span
                            className={`text-[10px] sm:text-xs px-2 py-0.5 rounded-full font-semibold flex-shrink-0 ${
                              l.level === 'Native'
                                ? 'bg-accent3/20 text-accent3 border border-accent3/30'
                                : 'bg-accent/20 text-accent2 border border-accent/30'
                            }`}
                          >
                            {l.level}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </SubSection>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
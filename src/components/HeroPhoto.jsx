import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import cv from '../data/cv.json';

/* ============================================================
   FLOATING 3D PARTICLE (always on, subtle)
   ============================================================ */
function FloatingParticle({ delay, duration, top, side, size = 4 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: [0, 0.9, 0],
        y: [20, -60, -100],
        scale: [0.5, 1.2, 0.3],
      }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
        ease: 'easeOut',
      }}
      className="absolute rounded-full pointer-events-none"
      style={{
        top: `${top}%`,
        [side]: '-20px',
        width: size,
        height: size,
        background: 'radial-gradient(circle, #fff, #a855f7)',
        boxShadow: '0 0 12px rgba(168,85,247,0.9)',
        transform: 'translateZ(60px)',
      }}
    />
  );
}

/* ============================================================
   ENERGY RING — 3D orbital
   ============================================================ */
function EnergyRing({ delay, duration, size, tiltX, color, reverse = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.8 }}
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <motion.div
        animate={{ rotateZ: reverse ? -360 : 360 }}
        transition={{ duration, repeat: Infinity, ease: 'linear' }}
        className="rounded-full absolute"
        style={{
          width: `${size}%`,
          height: `${size}%`,
          border: `1.5px solid ${color}`,
          borderTopColor: color.replace('0.15', '0.9'),
          borderRightColor: color.replace('0.15', '0.4'),
          transform: `rotateX(${tiltX}deg)`,
          boxShadow: `0 0 30px ${color.replace('0.15', '0.3')}`,
        }}
      />
    </motion.div>
  );
}

/* ============================================================
   MAIN COMPONENT
   ============================================================ */
export default function HeroPhoto() {
  const [portalOpen, setPortalOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, o: 0 });
  const [clickCount, setClickCount] = useState(0);
  const cardRef = useRef(null);

  /* ===== AUTO-PORTAL-OPEN on mount ===== */
  useEffect(() => {
    const t = setTimeout(() => setPortalOpen(true), 300);
    return () => clearTimeout(t);
  }, []);

  /* ===== 3D TILT ===== */
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;

    setTilt({
      x: -((y - cy) / cy) * 16,
      y: ((x - cx) / cx) * 16,
    });
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      o: 0.4,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setGlare({ x: 50, y: 50, o: 0 });
  };

  /* ===== CLICK → PORTAL BURST ===== */
  const handleClick = () => {
    setClickCount((c) => c + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
      className="relative flex justify-center w-full perspective-1000"
    >
      <div className="relative w-full max-w-[200px] sm:max-w-[230px] md:max-w-[260px] lg:max-w-[290px]">

        {/* ========== AMBIENT MULTIVERSE GLOW ========== */}
        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            opacity: [0.4, 0.75, 0.4],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -inset-12 rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(99,102,241,0.4) 0%, rgba(168,85,247,0.2) 40%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />

        {/* ========== 3D ENERGY RINGS (portal) ========== */}
        <EnergyRing
          delay={0.2}
          duration={18}
          size={140}
          tiltX={72}
          color="rgba(99,102,241,0.15)"
        />
        <EnergyRing
          delay={0.4}
          duration={24}
          size={165}
          tiltX={68}
          color="rgba(168,85,247,0.15)"
          reverse
        />
        <EnergyRing
          delay={0.6}
          duration={32}
          size={190}
          tiltX={76}
          color="rgba(236,72,153,0.15)"
        />

        {/* ========== FLOATING PARTICLES ========== */}
        <FloatingParticle delay={0} duration={3.5} top={20} side="left" size={3} />
        <FloatingParticle delay={1.2} duration={4.2} top={60} side="left" size={4} />
        <FloatingParticle delay={0.6} duration={3.8} top={35} side="right" size={3} />
        <FloatingParticle delay={1.8} duration={4.5} top={75} side="right" size={4} />
        <FloatingParticle delay={2.4} duration={3.2} top={10} side="right" size={2} />

        {/* ========== 3D CARD ========== */}
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handleClick}
          animate={{
            rotateX: tilt.x,
            rotateY: tilt.y,
          }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative cursor-pointer"
        >
          {/* ===== PORTAL REVEAL (3D flip open) ===== */}
          <motion.div
            initial={{ rotateY: -90, opacity: 0, scale: 0.7 }}
            animate={{
              rotateY: portalOpen ? 0 : -90,
              opacity: portalOpen ? 1 : 0,
              scale: portalOpen ? 1 : 0.7,
            }}
            transition={{
              duration: 1.2,
              ease: [0.23, 1, 0.32, 1],
              delay: 0.1,
            }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative"
          >
            {/* ===== OUTER GLASS FRAME ===== */}
            <div
              className="relative rounded-2xl p-[2px] bg-gradient-to-br from-white/40 via-accent2/60 to-white/20 shadow-2xl shadow-accent/40"
              style={{ transform: 'translateZ(0px)' }}
            >
              {/* Glass inner */}
              <div className="rounded-[14px] bg-white/[0.05] backdrop-blur-2xl border border-white/15 p-2 relative overflow-hidden">

                {/* Top glass highlight */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent2/40 to-transparent" />

                {/* ===== PHOTO (POP-OUT 3D) ===== */}
                <div
                  className="rounded-xl overflow-hidden aspect-[4/5] relative"
                  style={{ transform: 'translateZ(40px)' }}
                >
                  <motion.img
                    src={cv.profile.photo}
                    alt={cv.profile.name}
                    initial={{ scale: 1.3, filter: 'blur(15px) brightness(0.3)' }}
                    animate={{ scale: 1, filter: 'blur(0px) brightness(1)' }}
                    transition={{ duration: 1.4, ease: 'easeOut', delay: 0.5 }}
                    onError={(e) => {
                      e.currentTarget.src = `https://ui-avatars.com/api/?name=Achmad+Fauzy&background=6366f1&color=fff&size=512&bold=true`;
                    }}
                    className="w-full h-full object-cover object-center"
                  />

                  {/* Glass reflection */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />

                  {/* Holographic glare */}
                  <div
                    className="absolute inset-0 pointer-events-none transition-opacity duration-200"
                    style={{
                      background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,${glare.o}), transparent 55%)`,
                    }}
                  />

                  {/* ===== LIGHT SWEEP (on click) ===== */}
                  <AnimatePresence>
                    {clickCount > 0 && (
                      <motion.div
                        key={clickCount}
                        initial={{ x: '-120%', skewX: -25 }}
                        animate={{ x: '220%', skewX: -25 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1, ease: 'easeInOut' }}
                        className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/60 to-transparent pointer-events-none"
                      />
                    )}
                  </AnimatePresence>

                  {/* ===== INNER GLOW (on click) ===== */}
                  <AnimatePresence>
                    {clickCount > 0 && (
                      <motion.div
                        key={`glow-${clickCount}`}
                        initial={{ opacity: 0 }}
                        animate={{
                          opacity: [0, 1, 0],
                          boxShadow: [
                            'inset 0 0 0 0 rgba(168,85,247,0)',
                            'inset 0 0 40px 5px rgba(168,85,247,0.7)',
                            'inset 0 0 0 0 rgba(168,85,247,0)',
                          ],
                        }}
                        transition={{ duration: 1 }}
                        className="absolute inset-0 rounded-xl pointer-events-none"
                      />
                    )}
                  </AnimatePresence>

                  {/* ===== SCAN LINE (on click) ===== */}
                  <AnimatePresence>
                    {clickCount > 0 && (
                      <motion.div
                        key={`scan-${clickCount}`}
                        initial={{ y: '-100%' }}
                        animate={{ y: '200%' }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: 'easeInOut' }}
                        className="absolute inset-x-0 h-1/3 bg-gradient-to-b from-transparent via-accent4/60 to-transparent pointer-events-none"
                      />
                    )}
                  </AnimatePresence>
                </div>

                {/* ===== CORNER ACCENT DOTS ===== */}
                <div className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full bg-accent4 shadow-[0_0_8px_rgba(6,182,212,0.9)]" />
                <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-accent3 shadow-[0_0_8px_rgba(236,72,153,0.9)]" />
                <div className="absolute bottom-2 left-2 w-1.5 h-1.5 rounded-full bg-accent2 shadow-[0_0_8px_rgba(168,85,247,0.9)]" />
                <div className="absolute bottom-2 right-2 w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(99,102,241,0.9)]" />
              </div>
            </div>

            {/* ===== SHOCKWAVE RINGS (on click) ===== */}
            <AnimatePresence>
              {clickCount > 0 && (
                <>
                  <motion.div
                    key={`wave1-${clickCount}`}
                    initial={{ scale: 1, opacity: 0.8 }}
                    animate={{ scale: 2.2, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="absolute inset-0 rounded-2xl border-2 border-accent4 pointer-events-none"
                  />
                  <motion.div
                    key={`wave2-${clickCount}`}
                    initial={{ scale: 1, opacity: 0.7 }}
                    animate={{ scale: 2.5, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.1, ease: 'easeOut', delay: 0.12 }}
                    className="absolute inset-0 rounded-2xl border-2 border-accent2 pointer-events-none"
                  />
                  <motion.div
                    key={`wave3-${clickCount}`}
                    initial={{ scale: 1, opacity: 0.6 }}
                    animate={{ scale: 2.8, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2, ease: 'easeOut', delay: 0.24 }}
                    className="absolute inset-0 rounded-2xl border border-accent3 pointer-events-none"
                  />
                </>
              )}
            </AnimatePresence>

            {/* ===== PARTICLE BURST (on click) ===== */}
            <AnimatePresence>
              {clickCount > 0 && (
                <>
                  {[...Array(16)].map((_, i) => {
                    const angle = (i / 16) * Math.PI * 2;
                    const distance = 80 + Math.random() * 60;
                    const colors = ['#6366f1', '#a855f7', '#ec4899', '#06b6d4'];
                    return (
                      <motion.div
                        key={`burst-${clickCount}-${i}`}
                        initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                        animate={{
                          x: Math.cos(angle) * distance,
                          y: Math.sin(angle) * distance,
                          scale: 0,
                          opacity: 0,
                        }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="absolute top-1/2 left-1/2 w-1.5 h-1.5 rounded-full pointer-events-none"
                        style={{
                          background: colors[i % 4],
                          boxShadow: `0 0 12px ${colors[i % 4]}`,
                        }}
                      />
                    );
                  })}
                </>
              )}
            </AnimatePresence>

            {/* ===== 3D FLOATING STAR (always) ===== */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -15, 0],
                  opacity: [0.4, 0.9, 0.4],
                  scale: [1, 1.4, 1],
                }}
                transition={{
                  duration: 3.5 + i * 0.6,
                  repeat: Infinity,
                  delay: i * 0.7,
                  ease: 'easeInOut',
                }}
                className="absolute w-1 h-1 rounded-full bg-white pointer-events-none"
                style={{
                  top: `${20 + i * 25}%`,
                  left: i % 2 === 0 ? '-10px' : 'auto',
                  right: i % 2 === 1 ? '-10px' : 'auto',
                  boxShadow: '0 0 10px rgba(255,255,255,0.95)',
                  transform: 'translateZ(60px)',
                }}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* ===== CAPTION ===== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="mt-5 text-center relative z-10"
        >
          <p className="text-sm sm:text-base font-bold text-white tracking-tight">
            {cv.profile.name}
          </p>
          <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">
            {cv.profile.location}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
import { useEffect, useRef } from 'react';

export default function MultiverseBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    let animationId;
    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e) => {
      targetMouseX = (e.clientX / w - 0.5) * 2;
      targetMouseY = (e.clientY / h - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove);

    // ---- 3D Starfield (dikurangi & lebih redup) ----
    const stars = Array.from({ length: 220 }, () => ({
      x: (Math.random() - 0.5) * w * 1.8,
      y: (Math.random() - 0.5) * h * 1.8,
      z: Math.random() * 1200 + 80,
      r: Math.random() * 1.0 + 0.25,          // lebih kecil
      twinkle: Math.random() * Math.PI * 2,
      twinkleSpeed: Math.random() * 0.03 + 0.008,
      hue: Math.random() > 0.8 ? 'purple' : Math.random() > 0.55 ? 'blue' : 'white',
    }));

    // ---- Cosmic Dust (lebih sedikit & redup) ----
    const dust = Array.from({ length: 40 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      r: Math.random() * 0.9 + 0.3,
      alpha: Math.random() * 0.22 + 0.06,     // lebih redup
      color: Math.random() > 0.5 ? '99,102,241' : '168,85,247',
    }));

    // ---- Nebula Clouds (jauh lebih redup) ----
    const nebulae = [
      { x: 0.18, y: 0.28, r: 0.42, color: '99,102,241', phase: 0 },
      { x: 0.82, y: 0.22, r: 0.46, color: '168,85,247', phase: 2 },
      { x: 0.5, y: 0.78, r: 0.5, color: '236,72,153', phase: 4 },
      { x: 0.12, y: 0.82, r: 0.36, color: '6,182,212', phase: 1 },
      { x: 0.88, y: 0.72, r: 0.4, color: '139,92,246', phase: 3 },
      { x: 0.45, y: 0.15, r: 0.3, color: '59,130,246', phase: 5 },
    ];

    // ---- Orbiting Planets (lebih kecil & redup) ----
    const planets = [
      { angle: 0, radius: 0.30, speed: 0.00018, size: 1.6, color: '99,102,241', ring: false },
      { angle: 2.1, radius: 0.44, speed: 0.00012, size: 2.2, color: '168,85,247', ring: true },
      { angle: 4.2, radius: 0.56, speed: 0.00009, size: 1.4, color: '6,182,212', ring: false },
      { angle: 1.4, radius: 0.38, speed: 0.00015, size: 1.2, color: '236,72,153', ring: true },
    ];

    // ---- Shooting Stars (lebih jarang & redup) ----
    const shootingStars = [];
    const spawnShootingStar = () => {
      const depth = Math.random() * 0.7 + 0.2;
      const fromLeft = Math.random() > 0.5;
      shootingStars.push({
        x: fromLeft ? -100 : w + 100,
        y: Math.random() * h * 0.45,
        vx: (fromLeft ? 1 : -1) * (Math.random() * 3 + 5) * depth,
        vy: (Math.random() * 1.5 + 2.5) * depth,
        length: 120 * depth + 70,
        depth,
        life: 0,
        maxLife: 100,
        thickness: depth * 1.8 + 0.4,          // lebih tipis
        color: ['99,102,241', '168,85,247', '236,72,153', '6,182,212'][
          Math.floor(Math.random() * 4)
        ],
      });
    };
    let spawnTimer = 0;

    // ---- Aurora Rings (sangat subtle) ----
    const rings = [
      { radius: 0.32, color: '99,102,241', speed: 0.00008, phase: 0 },
      { radius: 0.48, color: '168,85,247', speed: -0.00006, phase: 2 },
      { radius: 0.64, color: '236,72,153', speed: 0.00005, phase: 4 },
    ];

    // Initial burst — cukup 2
    for (let i = 0; i < 2; i++) {
      setTimeout(spawnShootingStar, i * 600);
    }

    const draw = () => {
      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      // Clear lebih gelap & trail lebih cepat hilang
      ctx.fillStyle = 'rgba(2, 2, 6, 0.42)';
      ctx.fillRect(0, 0, w, h);

      const time = Date.now();
      const cx = w / 2 + mouseX * 20;
      const cy = h / 2 + mouseY * 20;

      // ===== AURORA RINGS (redup) =====
      rings.forEach((ring) => {
        const rr = Math.min(w, h) * ring.radius;
        const grad = ctx.createLinearGradient(
          cx - rr,
          cy - rr,
          cx + rr,
          cy + rr
        );
        const pulse = 0.02 + Math.sin(time * 0.0006 + ring.phase) * 0.012;
        grad.addColorStop(0, `rgba(${ring.color}, 0)`);
        grad.addColorStop(0.5, `rgba(${ring.color}, ${pulse})`);
        grad.addColorStop(1, `rgba(${ring.color}, 0)`);

        ctx.beginPath();
        ctx.arc(cx, cy, rr, 0, Math.PI * 2);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Rotating arc — sangat tipis
        const startAngle = time * ring.speed * 10;
        ctx.beginPath();
        ctx.arc(cx, cy, rr, startAngle, startAngle + Math.PI * 0.4);
        ctx.strokeStyle = `rgba(${ring.color}, 0.08)`;
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      // ===== NEBULA CLOUDS (redup drastis) =====
      nebulae.forEach((n) => {
        const nx = n.x * w + Math.sin(time * 0.0004 + n.phase) * 70 + mouseX * 25;
        const ny = n.y * h + Math.cos(time * 0.0004 + n.phase) * 70 + mouseY * 25;
        const nr = Math.min(w, h) * n.r;
        const grad = ctx.createRadialGradient(nx, ny, 0, nx, ny, nr);
        grad.addColorStop(0, `rgba(${n.color}, 0.07)`);     // turun dari 0.18
        grad.addColorStop(0.35, `rgba(${n.color}, 0.03)`);  // turun dari 0.08
        grad.addColorStop(1, `rgba(${n.color}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(nx, ny, nr, 0, Math.PI * 2);
        ctx.fill();
      });

      // ===== COSMIC DUST =====
      dust.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0) d.x = w;
        if (d.x > w) d.x = 0;
        if (d.y < 0) d.y = h;
        if (d.y > h) d.y = 0;

        const dx = d.x + mouseX * 30;
        const dy = d.y + mouseY * 30;
        const glow = ctx.createRadialGradient(dx, dy, 0, dx, dy, d.r * 5);
        glow.addColorStop(0, `rgba(${d.color}, ${d.alpha})`);
        glow.addColorStop(1, `rgba(${d.color}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(dx, dy, d.r * 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(dx, dy, d.r * 0.7, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${d.alpha * 0.5})`;
        ctx.fill();
      });

      // ===== ORBITING PLANETS (redup) =====
      planets.forEach((p) => {
        p.angle += p.speed;
        const px = cx + Math.cos(p.angle) * w * p.radius;
        const py = cy + Math.sin(p.angle) * h * p.radius * 0.5;
        const size = p.size + Math.sin(time * 0.002 + p.angle) * 0.3;

        // Orbit trail
        ctx.beginPath();
        ctx.ellipse(cx, cy, w * p.radius, h * p.radius * 0.5, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${p.color}, 0.02)`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Planet glow — dikurangi drastis
        const glow = ctx.createRadialGradient(px, py, 0, px, py, size * 8);
        glow.addColorStop(0, `rgba(${p.color}, 0.30)`);     // turun dari 0.6
        glow.addColorStop(0.3, `rgba(${p.color}, 0.10)`);   // turun dari 0.2
        glow.addColorStop(1, `rgba(${p.color}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(px, py, size * 8, 0, Math.PI * 2);
        ctx.fill();

        // Planet core
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, 0.75)`;           // tidak full terang
        ctx.fill();

        // Inner highlight
        ctx.beginPath();
        ctx.arc(px - size * 0.3, py - size * 0.3, size * 0.35, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,0.25)`;           // turun dari 0.5
        ctx.fill();

        // Ring
        if (p.ring) {
          ctx.beginPath();
          ctx.ellipse(px, py, size * 2.8, size * 0.9, p.angle * 2, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${p.color}, 0.3)`;        // turun dari 0.5
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      // ===== 3D STARFIELD (redup) =====
      stars.forEach((s) => {
        s.twinkle += s.twinkleSpeed;
        const perspective = 700 / s.z;
        const sx = w / 2 + (s.x + mouseX * 80) * perspective;
        const sy = h / 2 + (s.y + mouseY * 80) * perspective;
        const sr = s.r * perspective;

        if (sx < -50 || sx > w + 50 || sy < -50 || sy > h + 50) {
          s.z = 1200;
          return;
        }

        // Alpha lebih rendah
        const alpha = 0.20 + Math.sin(s.twinkle) * 0.35;    // turun dari 0.35 + 0.55
        const colorMap = {
          white: `rgba(255,255,255,${alpha})`,
          blue: `rgba(147,197,253,${alpha})`,
          purple: `rgba(196,181,253,${alpha})`,
        };

        // Glow hanya untuk bintang besar — lebih redup
        if (sr > 1.0) {
          const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr * 5);
          glow.addColorStop(0, `rgba(196,181,253,${alpha * 0.22})`);
          glow.addColorStop(1, 'rgba(196,181,253,0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(sx, sy, sr * 5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Star core
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fillStyle = colorMap[s.hue];
        ctx.fill();

        // Cross-flare — lebih tipis & jarang
        if (sr > 1.6) {
          ctx.strokeStyle = `rgba(255,255,255,${alpha * 0.4})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(sx - sr * 3, sy);
          ctx.lineTo(sx + sr * 3, sy);
          ctx.moveTo(sx, sy - sr * 3);
          ctx.lineTo(sx, sy + sr * 3);
          ctx.stroke();
        }

        // Slow z-drift
        s.z -= 0.3;
        if (s.z < 50) {
          s.z = 1200;
          s.x = (Math.random() - 0.5) * w * 1.8;
          s.y = (Math.random() - 0.5) * h * 1.8;
        }
      });

      // ===== SHOOTING STARS (lebih jarang & redup) =====
      spawnTimer++;
      if (spawnTimer >= 90) {                       // lebih jarang (dari 50 → 90)
        spawnTimer = 0;
        if (shootingStars.length < 3) spawnShootingStar();   // max 3 (dari 6)
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        ss.x += ss.vx;
        ss.y += ss.vy;
        ss.life++;

        const lifeRatio = ss.life / ss.maxLife;
        const alpha = Math.sin(lifeRatio * Math.PI) * ss.depth * 0.8;  // turun 20%

        const tailX = ss.x - ss.vx * (ss.length / 16);
        const tailY = ss.y - ss.vy * (ss.length / 16);

        const grad = ctx.createLinearGradient(ss.x, ss.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255,255,255,${alpha * 0.9})`);
        grad.addColorStop(0.25, `rgba(${ss.color},${alpha * 0.7})`);
        grad.addColorStop(1, `rgba(${ss.color},0)`);

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = ss.thickness;
        ctx.lineCap = 'round';
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Head glow — lebih kecil
        const headGlow = ctx.createRadialGradient(ss.x, ss.y, 0, ss.x, ss.y, ss.thickness * 7);
        headGlow.addColorStop(0, `rgba(255,255,255,${alpha * 0.9})`);
        headGlow.addColorStop(0.3, `rgba(${ss.color},${alpha * 0.5})`);
        headGlow.addColorStop(1, `rgba(${ss.color},0)`);
        ctx.fillStyle = headGlow;
        ctx.beginPath();
        ctx.arc(ss.x, ss.y, ss.thickness * 7, 0, Math.PI * 2);
        ctx.fill();

        if (
          ss.life > ss.maxLife ||
          ss.x < -300 ||
          ss.x > w + 300 ||
          ss.y > h + 300
        ) {
          shootingStars.splice(i, 1);
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="multiverse-canvas"
      aria-hidden="true"
    />
  );
}
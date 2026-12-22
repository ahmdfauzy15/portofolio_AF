import { useEffect, useRef } from 'react';

export default function ShootingStars() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let w, h;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Stars (static background stars with depth)
    const stars = Array.from({ length: 180 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      z: Math.random() * 3 + 0.5,
      r: Math.random() * 1.2 + 0.2,
      twinkle: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.02 + 0.005,
    }));

    // Shooting stars with 3D depth
    const shootingStars = [];
    const spawnShootingStar = () => {
      const depth = Math.random() * 0.8 + 0.2; // 0.2 = far, 1.0 = near
      shootingStars.push({
        x: Math.random() * w * 0.8 + w * 0.1,
        y: Math.random() * h * 0.4 - 100,
        vx: (Math.random() * 4 + 6) * depth,
        vy: (Math.random() * 3 + 5) * depth,
        length: 120 * depth + 60,
        depth,
        life: 0,
        maxLife: 90,
        thickness: depth * 2.2 + 0.6,
        color: Math.random() > 0.5 ? '99,102,241' : '168,85,247',
      });
    };

    // Spawn shooting stars periodically
    let spawnTimer = 0;
    const spawnInterval = 55; // frames

    const draw = () => {
      // Clear with slight trail fade
      ctx.fillStyle = 'rgba(5, 5, 10, 0.35)';
      ctx.fillRect(0, 0, w, h);

      // Draw static stars
      stars.forEach((s) => {
        s.twinkle += s.speed;
        const alpha = 0.4 + Math.sin(s.twinkle) * 0.4;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.fill();

        // Subtle glow for larger stars
        if (s.r > 1) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(168,85,247,${alpha * 0.08})`;
          ctx.fill();
        }
      });

      // Spawn
      spawnTimer++;
      if (spawnTimer >= spawnInterval) {
        spawnTimer = 0;
        if (shootingStars.length < 4) spawnShootingStar();
      }

      // Draw & update shooting stars
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        ss.x += ss.vx;
        ss.y += ss.vy;
        ss.life++;

        const lifeRatio = ss.life / ss.maxLife;
        const alpha = Math.sin(lifeRatio * Math.PI) * ss.depth;

        // Trail gradient
        const tailX = ss.x - ss.vx * (ss.length / 20);
        const tailY = ss.y - ss.vy * (ss.length / 20);

        const grad = ctx.createLinearGradient(ss.x, ss.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255,255,255,${alpha})`);
        grad.addColorStop(0.3, `rgba(${ss.color},${alpha * 0.8})`);
        grad.addColorStop(1, `rgba(${ss.color},0)`);

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = ss.thickness;
        ctx.lineCap = 'round';
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Head glow
        ctx.beginPath();
        ctx.arc(ss.x, ss.y, ss.thickness * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha * 0.9})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(ss.x, ss.y, ss.thickness * 6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${ss.color},${alpha * 0.15})`;
        ctx.fill();

        // Remove if off-screen or expired
        if (
          ss.life > ss.maxLife ||
          ss.x > w + 200 ||
          ss.y > h + 200 ||
          ss.x < -200 ||
          ss.y < -200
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
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-20 pointer-events-none"
      style={{ background: 'radial-gradient(ellipse at top, #0d0d1a 0%, #05050a 60%)' }}
    />
  );
}
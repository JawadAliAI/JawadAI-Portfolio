import { useEffect, useRef } from 'react';

const isTouchDevice = () => typeof window !== 'undefined' && 'ontouchstart' in window;

const CanvasBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (isTouchDevice()) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Particle[] = [];
    const particleCount = Math.min(Math.floor((width * height) / 9000), 100);
    const connectionDistance = 120;
    const mouse = { x: -1000, y: -1000, active: false };

    class Particle {
      x: number; y: number; vx: number; vy: number; radius: number;
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 1.5 + 1;
      }
      update() {
        this.x += this.vx; this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
        if (mouse.active) {
          const dx = mouse.x - this.x, dy = mouse.y - this.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 200) { this.x += dx * 0.005; this.y += dy * 0.005; }
        }
      }
      draw(c: CanvasRenderingContext2D) {
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        c.fillStyle = 'rgba(215, 226, 234, 0.4)';
        c.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) particles.push(new Particle());

    const cellSize = connectionDistance;
    const cellKey = (cx: number, cy: number) => `${cx},${cy}`;

    const buildGrid = () => {
      const grid = new Map<string, Particle[]>();
      for (const p of particles) {
        const cx = Math.floor(p.x / cellSize);
        const cy = Math.floor(p.y / cellSize);
        const key = cellKey(cx, cy);
        if (!grid.has(key)) grid.set(key, []);
        grid.get(key)!.push(p);
      }
      return grid;
    };

    const getNeighbors = (grid: Map<string, Particle[]>, p: Particle) => {
      const cx = Math.floor(p.x / cellSize);
      const cy = Math.floor(p.y / cellSize);
      const neighbors: Particle[] = [];
      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          const cell = grid.get(cellKey(cx + dx, cy + dy));
          if (cell) neighbors.push(...cell);
        }
      }
      return neighbors;
    };

    let resizeFrame: number;
    const handleResize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      });
    };

    const handleMouseMove = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true; };
    const handleMouseLeave = () => { mouse.active = false; mouse.x = -1000; mouse.y = -1000; };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => { p.update(); p.draw(ctx); });

      const grid = buildGrid();
      const seen = new Set<string>();

      for (const pi of particles) {
        const neighbors = getNeighbors(grid, pi);
        for (const pj of neighbors) {
          if (pi === pj) continue;
          const pairKey = pi.x < pj.x ? `${pi.x},${pi.y}-${pj.x},${pj.y}` : `${pj.x},${pj.y}-${pi.x},${pi.y}`;
          if (seen.has(pairKey)) continue;
          seen.add(pairKey);
          const dist = Math.hypot(pi.x - pj.x, pi.y - pj.y);
          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * 0.12;
            ctx.beginPath(); ctx.moveTo(pi.x, pi.y); ctx.lineTo(pj.x, pj.y);
            ctx.strokeStyle = `rgba(215, 226, 234, ${alpha})`; ctx.lineWidth = 0.5; ctx.stroke();
          }
        }

        if (mouse.active) {
          const distToMouse = Math.hypot(pi.x - mouse.x, pi.y - mouse.y);
          if (distToMouse < 180) {
            const alpha = (1 - distToMouse / 180) * 0.18;
            ctx.beginPath(); ctx.moveTo(pi.x, pi.y); ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(0, 242, 254, ${alpha})`; ctx.lineWidth = 0.6; ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      cancelAnimationFrame(resizeFrame);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  if (isTouchDevice()) {
    return (
      <div
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,242,254,0.03) 0%, transparent 70%)',
          animation: 'mobileBg 8s ease-in-out infinite alternate',
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[1] h-full w-full opacity-[0.25]"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default CanvasBackground;

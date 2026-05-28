import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import FadeIn from './FadeIn';

interface Stat {
  value: number;
  suffix: string;
  prefix: string;
  label: string;
}

const STATS: Stat[] = [
  { value: 3, suffix: '+', prefix: '', label: 'Years Experience' },
  { value: 10, suffix: 'K+', prefix: '', label: 'Daily Users Served' },
  { value: 20, suffix: '+', prefix: '', label: 'AI Agents Built' },
  { value: 80, suffix: '%', prefix: '', label: 'GPU Cost Reduction' },
];

const useCountUp = (target: number, duration: number, active: boolean, reduced: boolean) => {
  const [count, setCount] = useState(0);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (!active) return;
    if (reduced) { setCount(target); return; }

    const start = performance.now();
    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) frameRef.current = requestAnimationFrame(step);
    };
    frameRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameRef.current);
  }, [active, target, duration, reduced]);

  return count;
};

const StatCard = ({ stat, index, active }: { stat: Stat; index: number; active: boolean }) => {
  const prefersReduced = useReducedMotion() ?? false;
  const count = useCountUp(stat.value, 1800, active, prefersReduced);

  return (
    <FadeIn delay={index * 0.1} y={30}>
      <div className="group flex flex-col items-center gap-3 p-8 rounded-[28px] border border-[#D7E2EA]/8 bg-[#141418] transition-all duration-300 hover:border-[#00f2fe]/30 hover:shadow-[0_0_30px_rgba(0,242,254,0.08)]">
        <span
          className="font-black text-white leading-none"
          style={{ fontFamily: 'Kanit, sans-serif', fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          {stat.prefix}{count}{stat.suffix}
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D7E2EA]/50 text-center">
          {stat.label}
        </span>
      </div>
    </FadeIn>
  );
};

const StatsSection = () => {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setActive(true); },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-16 sm:py-20 z-20"
    >
      <div className="mx-auto max-w-5xl grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {STATS.map((stat, i) => (
          <StatCard key={stat.label} stat={stat} index={i} active={active} />
        ))}
      </div>
    </section>
  );
};

export default StatsSection;

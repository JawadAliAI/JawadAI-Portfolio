import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import FadeIn from './FadeIn';

interface StatItemProps {
  targetValue: number;
  suffix: string;
  label: string;
  delay: number;
}

const StatCard = ({ targetValue, suffix, label, delay }: StatItemProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);
  const [hasTriggered, setHasTriggered] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) {
      setValue(targetValue);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggered) {
          setHasTriggered(true);
          let startTimestamp: number | null = null;
          const duration = 1500; // 1.5 seconds count animation

          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            setValue(Math.floor(progress * targetValue));
            if (progress < 1) {
              window.requestAnimationFrame(step);
            }
          };

          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );

    const currentCard = cardRef.current;
    if (currentCard) {
      observer.observe(currentCard);
    }

    return () => {
      if (currentCard) {
        observer.unobserve(currentCard);
      }
    };
  }, [targetValue, hasTriggered, prefersReduced]);

  return (
    <FadeIn delay={delay} y={30} className="w-full">
      <div
        ref={cardRef}
        className="group relative flex flex-col justify-center items-center text-center p-6 sm:p-8 rounded-3xl bg-[#141418] border-2 border-white/[0.04] transition-all duration-500 hover:border-[#00f2fe]/40 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(0,242,254,0.1)] overflow-hidden"
      >
        {/* Shimmer overlay effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />

        {/* Counter Number */}
        <span className="font-kanit font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-none drop-shadow-[0_0_12px_rgba(255,255,255,0.05)]">
          {value}
          <span className="text-[#00f2fe]">{suffix}</span>
        </span>

        {/* Label */}
        <span className="mt-3 text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] text-[#D7E2EA]/55 group-hover:text-white transition-colors duration-300">
          {label}
        </span>
      </div>
    </FadeIn>
  );
};

const StatsSection = () => {
  return (
    <section className="relative w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-16 sm:py-20 z-20">
      <div className="mx-auto max-w-5xl grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          targetValue={3}
          suffix="+"
          label="Years Experience"
          delay={0}
        />
        <StatCard
          targetValue={10}
          suffix="K+"
          label="Daily Users"
          delay={0.1}
        />
        <StatCard
          targetValue={20}
          suffix="+"
          label="Agents Built"
          delay={0.2}
        />
        <StatCard
          targetValue={80}
          suffix="%"
          label="Cost Reduction"
          delay={0.3}
        />
      </div>
    </section>
  );
};

export default StatsSection;

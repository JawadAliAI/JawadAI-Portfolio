import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface LoadingScreenProps {
  onComplete?: () => void;
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    // Guard using sessionStorage so it only shows once per tab session
    const hasLoaded = sessionStorage.getItem('jay-portfolio-loaded');
    if (hasLoaded || prefersReduced) {
      onComplete?.();
      return;
    }

    const timer = setTimeout(() => {
      sessionStorage.setItem('jay-portfolio-loaded', 'true');
      onComplete?.();
    }, 2400); // Progress bar sweeps in 1.8s, holds briefly, then exits

    return () => clearTimeout(timer);
  }, [prefersReduced, onComplete]);

  const titleLetters = Array.from("JAWAD ALI YOUSAFZAI");

  // Animation variants
  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const letterVariants = {
    initial: { y: 20, opacity: 0 },
    animate: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.215, 0.61, 0.355, 1] as const },
    },
  };

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#08080B] text-white"
      initial={{ opacity: 1, y: 0 }}
      exit={{
        opacity: 0,
        y: '-100%',
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const },
      }}
    >
      <div className="flex flex-col items-center gap-6">
        {/* Staggered Title */}
        <motion.h1
          variants={containerVariants}
          initial="initial"
          animate="animate"
          className="font-black tracking-[0.2em] text-center select-none uppercase font-kanit text-lg sm:text-2xl md:text-3xl"
        >
          {titleLetters.map((char, index) => (
            <motion.span
              key={index}
              variants={letterVariants}
              className="inline-block"
              style={{ marginRight: char === ' ' ? '0.4em' : '0.05em' }}
            >
              {char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Cyan Loading Bar Container */}
        <div className="relative w-44 sm:w-60 h-[1.5px] bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="absolute left-0 top-0 h-full bg-[#00f2fe]"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
            style={{ boxShadow: '0 0 10px rgba(0, 242, 254, 0.8)' }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;

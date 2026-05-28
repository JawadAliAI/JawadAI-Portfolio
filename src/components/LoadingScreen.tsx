import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const LETTERS = 'JAWAD ALI YOUSAFZAI'.split('');

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [visible, setVisible] = useState(true);
  const prefersReduced = useReducedMotion();
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (prefersReduced) {
      onCompleteRef.current();
      return;
    }
    const timer = setTimeout(() => setVisible(false), 2200);
    return () => clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#08080B]"
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={(definition) => {
            if (definition === 'exit') onCompleteRef.current();
          }}
        >
          {/* Staggered letters */}
          <motion.div
            className="flex flex-wrap justify-center gap-x-[0.15em] gap-y-2 px-4"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.04 } },
            }}
            initial="hidden"
            animate="show"
          >
            {LETTERS.map((letter, i) => (
              <motion.span
                key={i}
                className="font-black uppercase text-white"
                style={{
                  fontFamily: 'Kanit, sans-serif',
                  fontSize: 'clamp(1.8rem, 6vw, 5rem)',
                  letterSpacing: '-0.02em',
                }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.25, 0.1, 0.25, 1] } },
                }}
              >
                {letter === ' ' ? ' ' : letter}
              </motion.span>
            ))}
          </motion.div>

          {/* Progress bar */}
          <div className="mt-10 w-48 h-px bg-white/10 overflow-hidden rounded-full">
            <motion.div
              className="h-full bg-[#00f2fe]"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;

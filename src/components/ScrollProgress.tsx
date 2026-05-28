import { useScroll, useSpring, motion, useReducedMotion } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#00f2fe] origin-left z-[99998]"
      style={{ scaleX }}
    />
  );
};

export default ScrollProgress;

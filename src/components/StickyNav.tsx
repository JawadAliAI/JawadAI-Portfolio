import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Download } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const StickyNav = () => {
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const hero = document.getElementById('hero-sentinel');
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          key="sticky-nav"
          className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 h-14 backdrop-blur-md bg-white/5 border-b border-white/5"
          initial={prefersReduced ? false : { y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={prefersReduced ? {} : { y: -60, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          {/* Logo */}
          <span
            className="font-black uppercase text-white tracking-tighter"
            style={{ fontFamily: 'Kanit, sans-serif', fontSize: '1.1rem' }}
          >
            JAY
          </span>

          {/* Center links */}
          <motion.ul
            className="hidden md:flex items-center gap-8"
            variants={{ show: { transition: { staggerChildren: 0.06 } } }}
            initial="hidden"
            animate="show"
          >
            {NAV_LINKS.map((link) => (
              <motion.li
                key={link.label}
                variants={{
                  hidden: { opacity: 0, y: -8 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
                }}
              >
                <a
                  href={link.href}
                  className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70 transition-colors hover:text-[#00f2fe]"
                >
                  {link.label}
                </a>
              </motion.li>
            ))}
          </motion.ul>

          {/* Right CTAs */}
          <div className="flex items-center gap-3">
            <a
              href="/Jawad AI Developer.pdf"
              download
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70 backdrop-blur-md transition-all duration-300 hover:border-[#00f2fe]/50 hover:text-[#00f2fe]"
            >
              <Download size={11} strokeWidth={2} />
              Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-[#00f2fe]/30 bg-[#00f2fe]/10 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#00f2fe] backdrop-blur-md transition-all duration-300 hover:bg-[#00f2fe]/20 hover:border-[#00f2fe]/60"
            >
              Get in touch
            </a>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};

export default StickyNav;

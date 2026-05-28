import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Magnet from './Magnet';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const StickyNav = () => {
  const [isVisible, setIsVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    // We observe the hero section exit
    const heroSection = document.getElementById('hero');
    if (!heroSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Nav is visible only when hero is NOT intersecting
        setIsVisible(!entry.isIntersecting);
      },
      { threshold: 0, rootMargin: '-80px 0px 0px 0px' }
    );

    observer.observe(heroSection);
    return () => observer.disconnect();
  }, []);

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = '/Jawad AI Developer.pdf';
    link.download = 'Jawad_AI_Developer.pdf';
    link.click();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.nav
          initial={prefersReduced ? { opacity: 0 } : { y: -72, opacity: 0 }}
          animate={prefersReduced ? { opacity: 1 } : { y: 0, opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { y: -72, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3 border-b border-white/5 bg-black/45 backdrop-blur-md"
        >
          {/* Logo / Monogram */}
          <div className="flex items-center">
            <a
              href="#hero"
              className="font-black text-sm uppercase tracking-[0.25em] text-[#00f2fe] drop-shadow-[0_0_8px_rgba(0,242,254,0.3)] clickable"
            >
              JAY
            </a>
          </div>

          {/* Links Center */}
          <ul className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70 hover:text-[#00f2fe] transition-colors clickable"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Actions Right */}
          <div className="flex items-center gap-3">
            {/* Resume button */}
            <button
              onClick={downloadResume}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-[#D7E2EA]/80 transition-all duration-300 hover:bg-white/10 hover:text-white clickable"
            >
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>CV</span>
            </button>

            {/* Contact CTA */}
            <Magnet strength={3}>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-[#00f2fe]/30 bg-[#00f2fe]/10 px-4 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-[#00f2fe] backdrop-blur-md transition-all duration-300 hover:bg-[#00f2fe]/20 hover:border-[#00f2fe]/60 hover:shadow-[0_0_12px_rgba(0,242,254,0.25)] clickable"
              >
                Contact
              </a>
            </Magnet>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};

export default StickyNav;

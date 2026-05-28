import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import FadeIn from './FadeIn';
import Magnet from './Magnet';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const SUBTITLE = 'AI & Machine Learning Engineer';

const TAG_GLOWS = [
  { duration: 2.5 },
  { duration: 3.0 },
  { duration: 3.5 },
  { duration: 4.0 },
];

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [showSoundHint, setShowSoundHint] = useState(true);
  const [displayText, setDisplayText] = useState('');
  const [typingDone, setTypingDone] = useState(false);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const videoY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  // Typewriter effect
  useEffect(() => {
    if (prefersReduced) {
      setDisplayText(SUBTITLE);
      setTypingDone(true);
      return;
    }
    const startDelay = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayText(SUBTITLE.slice(0, i + 1));
        i++;
        if (i >= SUBTITLE.length) {
          clearInterval(interval);
          setTypingDone(true);
        }
      }, 45);
      return () => clearInterval(interval);
    }, 1200);
    return () => clearTimeout(startDelay);
  }, [prefersReduced]);

  // Auto-hide sound hint
  useEffect(() => {
    const t = setTimeout(() => setShowSoundHint(false), 6000);
    return () => clearTimeout(t);
  }, []);

  // Auto-mute when scrolled past hero
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          const v = videoRef.current;
          if (v && !v.muted) { v.muted = true; setMuted(true); }
        }
      },
      { threshold: 0, rootMargin: '-50% 0px 0px 0px' }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Snap-scroll to about on first wheel down
  useEffect(() => {
    let fired = false;
    const goToAbout = () => {
      if (fired) return;
      fired = true;
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const onWheel = (e: WheelEvent) => {
      if (fired || e.deltaY <= 0 || window.scrollY > 50) return;
      e.preventDefault();
      goToAbout();
    };
    const onKey = (e: KeyboardEvent) => {
      if (fired || window.scrollY > 50) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        goToAbout();
      }
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    setShowSoundHint(false);
  };

  const bracketVariants = {
    hidden: { opacity: 0, scale: 0.85 },
    visible: { opacity: 1, scale: 1 },
  };

  const bracketDelays = [0.2, 0.3, 0.4, 0.5];

  return (
    <section ref={sectionRef} className="relative h-screen w-full overflow-hidden bg-[#050507]">
      {/* Video Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/jawad.png"
          className="absolute left-0 top-[-80px] h-[calc(100%+80px)] w-full object-cover object-center opacity-75"
          style={prefersReduced ? {} : { y: videoY }}
        >
          <source src="/intro.mp4" type="video/mp4" />
        </motion.video>
      </div>

      {/* Camera Viewfinder HUD */}
      <div className="absolute inset-4 sm:inset-6 md:inset-8 border border-white/5 pointer-events-none z-20">
        {/* Top-left bracket */}
        <motion.div
          className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white/20"
          variants={bracketVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: bracketDelays[0], duration: 0.5, ease: 'easeOut' }}
        />
        {/* Top-right bracket */}
        <motion.div
          className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white/20"
          variants={bracketVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: bracketDelays[1], duration: 0.5, ease: 'easeOut' }}
        />
        {/* Bottom-left bracket */}
        <motion.div
          className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white/20"
          variants={bracketVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: bracketDelays[2], duration: 0.5, ease: 'easeOut' }}
        />
        {/* Bottom-right bracket */}
        <motion.div
          className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white/20"
          variants={bracketVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: bracketDelays[3], duration: 0.5, ease: 'easeOut' }}
        />

        <div className="absolute top-3 left-4 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[9px] uppercase tracking-[0.25em] text-white/50 font-mono">REC [RAW]</span>
        </div>
        <div className="absolute top-3 right-4 text-[9px] uppercase tracking-[0.25em] text-white/50 font-mono hidden sm:block">
          UHD 4K 24FPS
        </div>
        <div className="absolute bottom-3 left-4 text-[9px] uppercase tracking-[0.25em] text-white/50 font-mono hidden md:block">
          FACIAL PRESERVATION: 99.8%
        </div>
        <div className="absolute bottom-3 right-4 text-[9px] uppercase tracking-[0.25em] text-[#00f2fe] font-mono animate-pulse">
          AVATAR: LIVE
        </div>
      </div>

      {/* Cinematic Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-black/10 z-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/85 z-10" />
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[50vw] h-[50vw] rounded-full bg-[#00f2fe]/[0.02] filter blur-[120px] pointer-events-none z-10" />

      {/* Content Layer */}
      <div className="relative z-20 flex h-full flex-col">
        {/* Navigation */}
        <FadeIn delay={0} y={-20} className="relative">
          <div className="flex items-center justify-between px-6 md:px-12 pt-6 md:pt-8">
            <ul className="flex items-center gap-5 sm:gap-8 md:gap-12">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-white/70 transition-all hover:text-[#00f2fe] hover:scale-105"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <Magnet strength={3}>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-[#00f2fe]/30 bg-[#00f2fe]/10 px-4 py-2 sm:px-6 sm:py-2.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#00f2fe] backdrop-blur-md transition-all duration-300 hover:bg-[#00f2fe]/20 hover:border-[#00f2fe]/60 hover:scale-[1.05] hover:shadow-[0_0_15px_rgba(0,242,254,0.3)]"
              >
                Get in touch
              </a>
            </Magnet>
          </div>
        </FadeIn>

        {/* Hero content */}
        <div className="flex flex-1 items-center">
          <div className="w-full px-6 md:px-12 md:max-w-[58%] lg:max-w-[52%]">
            <FadeIn delay={0.25} y={20}>
              <p className="mb-4 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.4em] text-[#00f2fe] drop-shadow-[0_0_10px_rgba(0,242,254,0.3)]">
                AI / ML Portfolio · 2026
              </p>
            </FadeIn>

            <FadeIn delay={0.4} y={35}>
              <h1
                className="font-black uppercase leading-[0.88] tracking-tighter text-white"
                style={{ fontSize: 'clamp(2.5rem, 11vw, 9.5rem)' }}
              >
                Jawad Ali<br />Yousafzai
              </h1>
            </FadeIn>

            {/* Typewriter subtitle */}
            <FadeIn delay={0.7} y={20}>
              <p className="mt-5 md:mt-7 text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-[0.32em] text-white/80 min-h-[1.5em]">
                {displayText}
                {!typingDone && (
                  <span className="animate-pulse ml-0.5">|</span>
                )}
              </p>
            </FadeIn>

            {/* Specialty tags with pulse glow */}
            <FadeIn delay={0.85} y={20}>
              <div className="mt-4 flex flex-wrap gap-2 max-w-xl">
                {['Autonomous Agents', 'Generative AI', 'Computer Vision', 'RAG Pipelines'].map((tag, i) => (
                  <motion.span
                    key={tag}
                    className="text-[9px] sm:text-[10px] font-mono tracking-wider uppercase border border-white/10 bg-white/[0.03] px-3 py-1 rounded-full text-white/50"
                    animate={prefersReduced ? {} : {
                      boxShadow: [
                        '0 0 0px rgba(0,242,254,0)',
                        '0 0 12px rgba(0,242,254,0.35)',
                        '0 0 0px rgba(0,242,254,0)',
                      ],
                    }}
                    transition={{
                      duration: TAG_GLOWS[i].duration,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </FadeIn>

            {/* Availability badge */}
            <FadeIn delay={1.0} y={20}>
              <div className="mt-5 flex items-center gap-2.5 status-badge">
                <motion.span
                  className="h-2.5 w-2.5 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]"
                  animate={prefersReduced ? {} : { scale: [1, 1.25, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                />
                <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.3em] text-green-400/90">
                  Open to Work · 2026
                </span>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex items-end justify-between px-6 md:px-12 pb-7 sm:pb-10 md:pb-12">
          <FadeIn delay={1.0} y={20}>
            <a href="#about" aria-label="Scroll to about" className="group flex flex-col items-center gap-3">
              <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.35em] text-white/50 transition-colors duration-300 group-hover:text-[#00f2fe]">
                Scroll
              </span>
              <div className="relative h-12 w-px overflow-hidden bg-white/10">
                <span
                  className="absolute inset-x-0 top-0 h-1/2 w-full bg-[#00f2fe]"
                  style={{ animation: 'scrollLine 1.8s ease-in-out infinite' }}
                />
              </div>
            </a>
          </FadeIn>

          <FadeIn delay={1.0} y={20}>
            <div className="flex items-center gap-6">
              {showSoundHint && (
                <span
                  className="hidden sm:inline text-[9px] font-semibold uppercase tracking-[0.25em] text-[#00f2fe]"
                  style={{ animation: 'pulseFade 2s ease-in-out infinite' }}
                >
                  Unmute to listen to AI intro
                </span>
              )}
              {!muted && (
                <div className="flex items-center gap-1.5 h-6 opacity-80" aria-hidden="true">
                  <div className="w-0.5 h-4 bg-[#00f2fe] animate-[barHeight_1s_ease-in-out_infinite_alternate]" />
                  <div className="w-0.5 h-6 bg-[#00f2fe] animate-[barHeight_0.8s_ease-in-out_infinite_alternate_0.2s]" />
                  <div className="w-0.5 h-3 bg-[#00f2fe] animate-[barHeight_1.2s_ease-in-out_infinite_alternate_0.4s]" />
                  <div className="w-0.5 h-5 bg-[#00f2fe] animate-[barHeight_0.9s_ease-in-out_infinite_alternate_0.1s]" />
                  <div className="w-0.5 h-2 bg-[#00f2fe] animate-[barHeight_1.1s_ease-in-out_infinite_alternate_0.3s]" />
                </div>
              )}
              <Magnet strength={3}>
                <button
                  onClick={toggleMute}
                  aria-label={muted ? 'Unmute AI voice' : 'Mute AI voice'}
                  className="flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white backdrop-blur-md transition-all duration-300 hover:border-[#00f2fe]/40 hover:bg-[#00f2fe]/10 hover:text-[#00f2fe] hover:scale-110 hover:shadow-[0_0_15px_rgba(0,242,254,0.25)]"
                >
                  {muted ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <line x1="23" y1="9" x2="17" y2="15" />
                      <line x1="17" y1="9" x2="23" y2="15" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                    </svg>
                  )}
                </button>
              </Magnet>
              <Magnet strength={3}>
                <a
                  href="/Jawad AI Developer.pdf"
                  download
                  className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70 backdrop-blur-md transition-all duration-300 hover:border-[#00f2fe]/40 hover:text-[#00f2fe] hover:bg-[#00f2fe]/10"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Resume
                </a>
              </Magnet>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Hero sentinel for StickyNav */}
      <div id="hero-sentinel" className="absolute bottom-0 left-0 h-px w-full pointer-events-none" />

      <style>{`
        @keyframes scrollLine {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
        @keyframes pulseFade {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
        @keyframes barHeight {
          0% { height: 4px; }
          100% { height: 20px; }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;

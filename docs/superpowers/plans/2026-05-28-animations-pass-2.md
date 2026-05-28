# Portfolio Animation Pass 2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a scroll progress bar, magnetic CTAs, typewriter hero subtitle, HUD draw animation, video parallax, tag pulse, project card tilt + odometer, upgraded simulator UIs, About mouse parallax + multi-color tag glow, and Contact card 3D tilt + shine sweep.

**Architecture:** All animations use Framer Motion (already installed). No new dependencies. Each task is one focused file or component. Global scroll state is read via `useScroll` from Framer Motion — no shared context needed. Mouse-tracking effects use local `useState` + `useEffect` per component.

**Tech Stack:** React 18, TypeScript, Framer Motion v12, Tailwind CSS v3, Vite

---

## File Map

| Action | Path |
|--------|------|
| Create | `src/components/ScrollProgress.tsx` |
| Modify | `src/App.tsx` |
| Modify | `src/components/HeroSection.tsx` |
| Modify | `src/components/StickyNav.tsx` |
| Modify | `src/components/ContactButton.tsx` |
| Modify | `src/components/ProjectsSection.tsx` |
| Modify | `src/components/AboutSection.tsx` |
| Modify | `src/components/ContactSection.tsx` |
| Modify | `src/components/simulators/TradingBotSimulator.tsx` |
| Modify | `src/components/simulators/MedicalAvatarSimulator.tsx` |
| Modify | `src/components/simulators/FineTuningSimulator.tsx` |
| Modify | `src/components/simulators/AgentSwarmSimulator.tsx` |

---

## Task 1: ScrollProgress component + wire into App

**Files:**
- Create: `src/components/ScrollProgress.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: Create `src/components/ScrollProgress.tsx`**

```tsx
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
```

- [ ] **Step 2: Add `ScrollProgress` to `src/App.tsx`**

Add the import and render it as the first child inside `<>`:

```tsx
import { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import MarqueeSection from './components/MarqueeSection';
import ContactSection from './components/ContactSection';
import CanvasBackground from './components/CanvasBackground';
import CustomCursor from './components/CustomCursor';
import StickyNav from './components/StickyNav';
import StatsSection from './components/StatsSection';
import ScrollProgress from './components/ScrollProgress';

const App = () => {
  const [loaded, setLoaded] = useState(() => {
    return typeof sessionStorage !== 'undefined' && sessionStorage.getItem('loaded') === '1';
  });

  const handleLoadComplete = () => {
    sessionStorage.setItem('loaded', '1');
    setLoaded(true);
  };

  return (
    <>
      <ScrollProgress />
      {!loaded && <LoadingScreen onComplete={handleLoadComplete} />}

      <main
        className="relative w-full text-white"
        style={{ overflowX: 'clip', background: '#08080B' }}
      >
        <CustomCursor />
        <CanvasBackground />
        <StickyNav />

        <HeroSection />
        <AboutSection />
        <StatsSection />
        <ServicesSection />
        <ProjectsSection />
        <MarqueeSection />
        <ContactSection />
      </main>
    </>
  );
};

export default App;
```

- [ ] **Step 3: Build and commit**

```bash
cd d:/Portfoilio/harsh-portfolio
npm run build 2>&1 | tail -4
git add src/components/ScrollProgress.tsx src/App.tsx
git commit -m "feat: add scroll progress bar"
```

Expected: `✓ built in X.XXs`

---

## Task 2: Magnetic CTAs — HeroSection, StickyNav, ContactButton

**Files:**
- Modify: `src/components/HeroSection.tsx`
- Modify: `src/components/StickyNav.tsx`
- Modify: `src/components/ContactButton.tsx`

`Magnet` component is at `src/components/Magnet.tsx`. Its props: `children`, `padding?: number` (default 100), `strength?: number` (default 2), `className?: string`.

- [ ] **Step 1: Wrap "Get in touch" CTA in HeroSection with Magnet**

In `src/components/HeroSection.tsx`, add import:
```tsx
import Magnet from './Magnet';
```

Find the "Get in touch" `<a>` in the nav (around line 188-193). Wrap it:
```tsx
<Magnet strength={3}>
  <a
    href="#contact"
    className="inline-flex items-center rounded-full border border-[#00f2fe]/30 bg-[#00f2fe]/10 px-4 py-2 sm:px-6 sm:py-2.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#00f2fe] backdrop-blur-md transition-all duration-300 hover:bg-[#00f2fe]/20 hover:border-[#00f2fe]/60 hover:scale-[1.05] hover:shadow-[0_0_15px_rgba(0,242,254,0.3)]"
  >
    Get in touch
  </a>
</Magnet>
```

Also wrap the resume download `<a>` in the bottom bar:
```tsx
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
```

- [ ] **Step 2: Wrap "Get in touch" CTA in StickyNav with Magnet**

In `src/components/StickyNav.tsx`, add import:
```tsx
import Magnet from './Magnet';
```

Find the "Get in touch" `<a>` (last element in the right CTAs div). Wrap it:
```tsx
<Magnet strength={3}>
  <a
    href="#contact"
    className="inline-flex items-center rounded-full border border-[#00f2fe]/30 bg-[#00f2fe]/10 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#00f2fe] backdrop-blur-md transition-all duration-300 hover:bg-[#00f2fe]/20 hover:border-[#00f2fe]/60"
  >
    Get in touch
  </a>
</Magnet>
```

- [ ] **Step 3: Wrap ContactButton with Magnet**

Replace entire `src/components/ContactButton.tsx`:

```tsx
import Magnet from './Magnet';

interface ContactButtonProps {
  label?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

const ContactButton = ({
  label = 'Contact Me',
  href = '#contact',
  onClick,
  className = '',
}: ContactButtonProps) => {
  return (
    <Magnet strength={3}>
      <a
        href={href}
        onClick={onClick}
        className={`inline-flex items-center justify-center rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-white whitespace-nowrap transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] ${className}`}
        style={{
          background:
            'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
          boxShadow:
            '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
          outline: '2px solid #FFFFFF',
          outlineOffset: '-3px',
        }}
      >
        {label}
      </a>
    </Magnet>
  );
};

export default ContactButton;
```

- [ ] **Step 4: Build and commit**

```bash
npm run build 2>&1 | tail -4
git add src/components/HeroSection.tsx src/components/StickyNav.tsx src/components/ContactButton.tsx
git commit -m "feat: wire Magnet to hero CTA, sticky nav CTA, and ContactButton"
```

Expected: `✓ built in X.XXs`

---

## Task 3: HeroSection — typewriter + HUD brackets + video parallax + tag pulse

**Files:**
- Modify: `src/components/HeroSection.tsx`

Read the full current file first before editing. Key areas:
- Subtitle `<p>` is around line 200-205: `AI & Machine Learning Engineer`
- 4 corner bracket divs start around line 105
- Video `<video>` tag is around line 91-102
- Specialty tags `FadeIn` block is around line 186-198

- [ ] **Step 1: Add typewriter hook + video parallax + update HeroSection**

Replace the full `src/components/HeroSection.tsx` with:

```tsx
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
          className="absolute inset-0 h-full w-full object-cover opacity-75"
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
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-black/35 z-10" />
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
          <div className="w-full max-w-7xl px-6 md:px-12">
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
```

- [ ] **Step 2: Build and commit**

```bash
npm run build 2>&1 | tail -4
git add src/components/HeroSection.tsx
git commit -m "feat: add typewriter subtitle, HUD bracket animation, video parallax, tag pulse glow"
```

Expected: `✓ built in X.XXs`

---

## Task 4: ProjectsSection — card rotateX tilt-in + odometer number

**Files:**
- Modify: `src/components/ProjectsSection.tsx`

- [ ] **Step 1: Replace `src/components/ProjectsSection.tsx`**

```tsx
import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import FadeIn from './FadeIn';
import LiveProjectButton from './LiveProjectButton';
import TradingBotSimulator from './simulators/TradingBotSimulator';
import MedicalAvatarSimulator from './simulators/MedicalAvatarSimulator';
import FineTuningSimulator from './simulators/FineTuningSimulator';
import AgentSwarmSimulator from './simulators/AgentSwarmSimulator';

interface ProjectData {
  number: string;
  category: string;
  name: string;
  liveUrl: string;
  description: string;
}

const PROJECTS: ProjectData[] = [
  {
    number: '01',
    category: 'Production · ML & LLM',
    name: 'Multi-Market AI Trading Bot',
    liveUrl: 'https://github.com/JawadAliAI',
    description: 'Developed an AI-driven multi-market execution bot utilizing classification, regression, and reinforcement learning models alongside LLM market sentiment analysis for equities, forex, and crypto.',
  },
  {
    number: '02',
    category: 'Healthcare · LLaMA & RAG',
    name: 'ProWell Medical Avatar',
    liveUrl: 'https://github.com/JawadAliAI',
    description: 'Fine-tuned multiple domain models (LLaMA, Zaphir 4B, BioBERT) to power a multilingual conversational healthcare avatar with advanced clinical RAG semantic search.',
  },
  {
    number: '03',
    category: 'Infrastructure · PyTorch & LoRA',
    name: 'Automated Fine-Tuning Pipeline',
    liveUrl: 'https://github.com/JawadAliAI',
    description: 'Engineered an automated LoRA-based fine-tuning workflow with model registry, dynamic A/B evaluation, and instant GPU resource management, reducing operational expenses by 80%.',
  },
  {
    number: '04',
    category: 'Agent Swarms · CrewAI & APIs',
    name: 'Production Multi-Agent Swarms',
    liveUrl: 'https://github.com/JawadAliAI',
    description: 'Architected an advanced multi-agent orchestrator managing 20+ specialized agents with intelligent dynamic routing, self-healing tool calling, and global conversation state management.',
  },
];

const OdometerNumber = ({ value }: { value: string }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="overflow-hidden leading-none" style={{ fontSize: 'clamp(2rem, 7vw, 100px)' }}>
      <motion.div
        className="font-black text-[#D7E2EA]/85 transition-all duration-500 group-hover:[text-shadow:0_0_20px_rgba(215,226,234,0.3)]"
        initial={prefersReduced ? false : { y: 40, opacity: 0 }}
        animate={visible ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      >
        {value}
      </motion.div>
    </div>
  );
};

interface ProjectCardProps {
  project: ProjectData;
  index: number;
  total: number;
}

const ProjectCard = ({ project, index, total }: ProjectCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (total - 1 - index) * 0.035;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  const rotateX = useTransform(scrollYProgress, [0, 0.6], [prefersReduced ? 0 : 8, 0]);

  const renderSimulator = () => {
    switch (project.number) {
      case '01': return <TradingBotSimulator />;
      case '02': return <MedicalAvatarSimulator />;
      case '03': return <FineTuningSimulator />;
      case '04': return <AgentSwarmSimulator />;
      default: return null;
    }
  };

  return (
    <div
      ref={cardRef}
      className="sticky h-[85vh] w-full"
      style={{ top: `${96 + index * 30}px`, perspective: '1200px' }}
    >
      <motion.article
        style={{ scale, rotateX }}
        className="group origin-top mx-auto h-full w-full flex flex-col gap-4 sm:gap-5 md:gap-6 rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA]/15 bg-[#0C0C0C]/95 backdrop-blur-md p-4 sm:p-5 md:p-6 hover:border-[#00f2fe]/30 transition-colors duration-500"
      >
        <div className="flex flex-col sm:flex-row items-start sm:justify-between gap-4">
          <div className="flex flex-row items-start gap-4 md:gap-8 min-w-0 w-full">
            <OdometerNumber value={project.number} />
            <div className="flex flex-col gap-1 pt-1 md:pt-3 min-w-0 flex-1">
              <span className="font-mono text-[9px] sm:text-xs uppercase tracking-widest text-[#00f2fe]">
                {project.category}
              </span>
              <h3
                className="font-semibold uppercase text-white leading-tight"
                style={{ fontSize: 'clamp(1rem, 2vw, 1.8rem)' }}
              >
                {project.name}
              </h3>
              <p className="hidden md:block font-light text-[#D7E2EA]/70 text-xs sm:text-sm max-w-3xl mt-1 leading-relaxed">
                {project.description}
              </p>
            </div>
          </div>
          <div className="shrink-0 self-start sm:self-auto pt-1 md:pt-3 w-full sm:w-auto">
            <LiveProjectButton href={project.liveUrl} className="w-full sm:w-auto hover:shadow-[0_0_15px_rgba(0,242,254,0.3)] transition-shadow duration-300" />
          </div>
        </div>
        <div className="flex-1 min-h-0 overflow-hidden relative rounded-[24px] sm:rounded-[32px]">
          {renderSimulator()}
        </div>
      </motion.article>
    </div>
  );
};

const ProjectsSection = () => {
  return (
    <section
      id="projects"
      className="relative z-20 -mt-10 sm:-mt-12 md:-mt-14 w-full rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] bg-[#0C0C0C] px-4 sm:px-6 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-24"
    >
      <FadeIn y={40}>
        <h2
          className="hero-heading text-center font-black uppercase tracking-tight leading-none mb-16 sm:mb-20 md:mb-28 text-white"
          style={{ fontSize: 'clamp(2.5rem, 11vw, 150px)' }}
        >
          Projects
        </h2>
      </FadeIn>
      <div className="mx-auto max-w-7xl">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={i}
            total={PROJECTS.length}
          />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
```

- [ ] **Step 2: Build and commit**

```bash
npm run build 2>&1 | tail -4
git add src/components/ProjectsSection.tsx
git commit -m "feat: add rotateX tilt-in and odometer number to project cards"
```

Expected: `✓ built in X.XXs`

---

## Task 5: TradingBotSimulator — candlestick chart + smooth price

**Files:**
- Modify: `src/components/simulators/TradingBotSimulator.tsx`

- [ ] **Step 1: Replace `src/components/simulators/TradingBotSimulator.tsx`**

```tsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Candle {
  open: number;
  close: number;
  high: number;
  low: number;
}

const generateCandle = (prev: number): Candle => {
  const open = prev;
  const change = (Math.random() - 0.48) * 0.008;
  const close = parseFloat((open + change).toFixed(4));
  const high = parseFloat((Math.max(open, close) + Math.random() * 0.002).toFixed(4));
  const low = parseFloat((Math.min(open, close) - Math.random() * 0.002).toFixed(4));
  return { open, close, high, low };
};

const CandlestickChart = ({ candles }: { candles: Candle[] }) => {
  const chartH = 96;
  const allPrices = candles.flatMap(c => [c.high, c.low]);
  const minP = Math.min(...allPrices);
  const maxP = Math.max(...allPrices);
  const range = maxP - minP || 0.001;
  const toY = (p: number) => chartH - ((p - minP) / range) * (chartH - 8) - 4;
  const candleW = 10;
  const gap = 4;

  return (
    <svg width="100%" height={chartH} className="w-full">
      {candles.map((c, i) => {
        const x = i * (candleW + gap) + candleW / 2;
        const isGreen = c.close >= c.open;
        const color = isGreen ? '#00f2fe' : '#ef4444';
        const bodyTop = toY(Math.max(c.open, c.close));
        const bodyH = Math.max(2, Math.abs(toY(c.open) - toY(c.close)));
        return (
          <g key={i}>
            <line x1={x} y1={toY(c.high)} x2={x} y2={toY(c.low)} stroke={color} strokeWidth="1" strokeOpacity="0.5" />
            <motion.rect
              x={x - candleW / 2}
              y={bodyTop}
              width={candleW}
              height={bodyH}
              fill={color}
              fillOpacity="0.8"
              initial={{ scaleY: 0, originY: 1 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              style={{ transformOrigin: `${x}px ${bodyTop + bodyH}px` }}
            />
          </g>
        );
      })}
    </svg>
  );
};

const TradingBotSimulator = () => {
  const [logs, setLogs] = useState<string[]>([
    '[SYSTEM] Booting CreaTech trading engine...',
    '[PIPELINE] Ingesting multi-market streams (forex, crypto)...',
  ]);
  const [candles, setCandles] = useState<Candle[]>(() => {
    const initial: Candle[] = [];
    let price = 1.0924;
    for (let i = 0; i < 8; i++) {
      const c = generateCandle(price);
      initial.push(c);
      price = c.close;
    }
    return initial;
  });
  const [price, setPrice] = useState(1.0924);
  const [direction, setDirection] = useState<'up' | 'down'>('up');

  useEffect(() => {
    const logInterval = setInterval(() => {
      const messages = [
        '[MARKET] Ingested live BTC/USD ticker feed.',
        '[MARKET] Ingested live EUR/USD ticker feed.',
        '[SENTIMENT] Parsing Twitter/Reddit sentiment indexes...',
        '[SENTIMENT] Sentiment score: +0.68 (highly bullish EUR).',
        '[MODEL] Core signal: BUY EUR/USD (Confidence: 89%).',
        '[AGENT] Dispatching limit buy order at broker API...',
        '[RISK] Dynamic stop-loss configured at -0.42%.',
        '[STATUS] Order filled. Waiting for trend confirmation...',
        '[STATUS] Trailing profit trigger active.',
        '[STATUS] Target profit reached! Trade closed (+1.25%).',
      ];
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      const timestamp = new Date().toLocaleTimeString();
      setLogs((prev) => [`[${timestamp}] ${randomMsg}`, ...prev.slice(0, 7)]);

      setCandles(prev => {
        const last = prev[prev.length - 1];
        const newCandle = generateCandle(last.close);
        setPrice(newCandle.close);
        setDirection(newCandle.close >= newCandle.open ? 'up' : 'down');
        return [...prev.slice(-7), newCandle];
      });
    }, 2500);

    return () => clearInterval(logInterval);
  }, []);

  return (
    <div className="w-full h-full grid grid-cols-1 lg:grid-cols-2 gap-4 bg-[#101014] p-4 sm:p-5 rounded-[24px] sm:rounded-[32px] border border-white/5 font-mono text-[10px] sm:text-xs text-[#D7E2EA]">
      <div className="flex flex-col justify-between border border-white/10 rounded-2xl p-4 bg-[#0a0a0c]">
        <div>
          <span className="text-[9px] uppercase tracking-wider text-[#00f2fe]">Market Feed</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-sm font-semibold">EUR / USD</span>
            <motion.span
              key={price}
              className={`text-sm font-bold transition-colors duration-300 ${direction === 'up' ? 'text-[#00f2fe]' : 'text-red-400'}`}
              initial={{ opacity: 0.6, y: direction === 'up' ? 4 : -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              {price} {direction === 'up' ? '▲' : '▼'}
            </motion.span>
          </div>
        </div>
        <div className="h-28 overflow-hidden mt-2">
          <CandlestickChart candles={candles} />
        </div>
        <div className="flex justify-between items-center text-[9px] text-white/40 mt-2">
          <span>CRITICAL STOP-LOSS: ACTIVE</span>
          <span>TP: +1.5%</span>
        </div>
      </div>
      <div className="flex flex-col bg-[#0a0a0c] border border-white/10 rounded-2xl p-4 overflow-hidden h-48 lg:h-auto">
        <span className="text-[9px] uppercase tracking-wider text-red-400 mb-2">Decision Logs</span>
        <div className="flex-1 overflow-y-auto space-y-1.5 scrollbar-thin select-none pr-1">
          <AnimatePresence initial={false}>
            {logs.map((log, index) => (
              <motion.div
                key={log}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className={`leading-relaxed break-all ${index === 0 ? 'text-[#00f2fe]' : 'text-white/60'}`}
              >
                {log}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default TradingBotSimulator;
```

- [ ] **Step 2: Build and commit**

```bash
npm run build 2>&1 | tail -4
git add src/components/simulators/TradingBotSimulator.tsx
git commit -m "feat: upgrade TradingBot with candlestick chart and animated price"
```

---

## Task 6: MedicalAvatarSimulator — brain ring + slide-in messages

**Files:**
- Modify: `src/components/simulators/MedicalAvatarSimulator.tsx`

- [ ] **Step 1: Replace `src/components/simulators/MedicalAvatarSimulator.tsx`**

```tsx
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BrainRing = () => (
  <div className="relative w-16 h-16 mx-auto mb-3">
    <motion.svg
      viewBox="0 0 64 64"
      className="w-full h-full"
      animate={{ rotate: 360 }}
      transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
    >
      <circle cx="32" cy="32" r="28" stroke="rgba(0,242,254,0.3)" strokeWidth="1.5" strokeDasharray="6 4" fill="none" />
      <circle cx="32" cy="32" r="20" stroke="rgba(0,242,254,0.15)" strokeWidth="1" fill="none" />
    </motion.svg>
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      animate={{ scale: [1, 1.3, 1] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="w-3 h-3 rounded-full bg-[#00f2fe]/60 shadow-[0_0_8px_rgba(0,242,254,0.8)]" />
    </motion.div>
  </div>
);

const MedicalAvatarSimulator = () => {
  const [messages, setMessages] = useState([
    { id: 0, sender: 'AI Doctor', text: 'Hello Jawad. Analyzing bio-telemetry. How are you feeling?' },
    { id: 1, sender: 'Patient', text: 'Feel mild chest tightness after moderate running.' },
    { id: 2, sender: 'AI Doctor', text: 'Cross-referencing symptoms via BioClinicalBERT and semantic RAG.' },
  ]);
  const [vitals, setVitals] = useState({ hr: 72, bp: '120/80' });
  const idRef = useRef(3);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const vitalInterval = setInterval(() => {
      setVitals({
        hr: Math.floor(Math.random() * 6) + 68,
        bp: `${Math.floor(Math.random() * 5) + 118}/${Math.floor(Math.random() * 3) + 78}`,
      });
    }, 3000);

    const chatInterval = setInterval(() => {
      const responsePool = [
        'Analyzing clinical studies for cardiovascular biomarkers...',
        'Biomarker analysis indicates steady lipid levels. Checking past EHR logs.',
        'Patient history loaded. No genetic history of ischemia detected.',
        'Diagnostic suggestion: Exercise-induced mild asthma. Verify with peak flow.',
        'Recommending low-intensity steady-state (LISS) training for 2 weeks.',
      ];
      const text = responsePool[Math.floor(Math.random() * responsePool.length)];
      setMessages(prev => [...prev.slice(-6), { id: idRef.current++, sender: 'AI Doctor', text }]);
    }, 4500);

    return () => { clearInterval(vitalInterval); clearInterval(chatInterval); };
  }, []);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  return (
    <div className="w-full h-full grid grid-cols-1 lg:grid-cols-[35%_65%] gap-4 bg-[#101014] p-4 sm:p-5 rounded-[24px] sm:rounded-[32px] border border-white/5 font-mono text-[10px] sm:text-xs text-[#D7E2EA]">
      <div className="flex flex-col gap-2.5 border border-white/10 rounded-2xl p-4 bg-[#0a0a0c] justify-center">
        <span className="text-[9px] uppercase tracking-wider text-[#00f2fe] mb-1 text-center">RAG Diagnostics</span>
        <BrainRing />
        <div className="flex flex-col gap-2">
          <div className="flex justify-between border-b border-white/5 pb-1">
            <span className="text-white/40">HEART RATE:</span>
            <motion.span
              key={vitals.hr}
              className="font-bold text-red-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {vitals.hr} BPM
            </motion.span>
          </div>
          <div className="flex justify-between border-b border-white/5 pb-1">
            <span className="text-white/40">BLOOD PRESSURE:</span>
            <span className="font-bold">{vitals.bp}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/40">BIOCLINICALBERT:</span>
            <span className="font-bold text-[#00f2fe]">ENGAGED</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col bg-[#0a0a0c] border border-white/10 rounded-2xl p-4 h-48 lg:h-auto overflow-hidden">
        <div className="flex justify-between items-center mb-2 border-b border-white/5 pb-1.5">
          <span className="text-[9px] uppercase tracking-wider text-green-400">Conversational Diagnostics</span>
          <span className="h-2 w-2 rounded-full bg-green-500 animate-ping" />
        </div>
        <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-2 pr-1 select-none">
          <AnimatePresence initial={false}>
            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="flex flex-col"
              >
                <span className={`text-[9px] uppercase ${m.sender === 'AI Doctor' ? 'text-[#00f2fe]' : 'text-purple-400'}`}>
                  {m.sender}
                </span>
                <p className="text-white/80 leading-relaxed mt-0.5">{m.text}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default MedicalAvatarSimulator;
```

- [ ] **Step 2: Build and commit**

```bash
npm run build 2>&1 | tail -4
git add src/components/simulators/MedicalAvatarSimulator.tsx
git commit -m "feat: upgrade MedicalAvatar with brain ring and slide-in messages"
```

---

## Task 7: FineTuningSimulator — self-drawing loss curve + GPU meter

**Files:**
- Modify: `src/components/simulators/FineTuningSimulator.tsx`

- [ ] **Step 1: Replace `src/components/simulators/FineTuningSimulator.tsx`**

```tsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const FineTuningSimulator = () => {
  const [epoch, setEpoch] = useState(1);
  const [loss, setLoss] = useState(1.42);
  const [points, setPoints] = useState<number[]>([1.42]);
  const [gpuTemp, setGpuTemp] = useState(71);

  useEffect(() => {
    const timer = setInterval(() => {
      setEpoch((prev) => (prev >= 10 ? 1 : prev + 1));
      setGpuTemp(Math.floor(Math.random() * 20) + 65);
      setLoss((prev) => {
        let next = prev - Math.random() * 0.15;
        if (next < 0.12) next = 1.42;
        const formatted = parseFloat(next.toFixed(3));
        setPoints((prevPoints) => {
          if (next === 1.42) return [1.42];
          return [...prevPoints.slice(-12), formatted];
        });
        return formatted;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const chartH = 100;
  const chartW = 100;
  const pathD = points.map((p, index) => {
    const x = (index / Math.max(1, points.length - 1)) * chartW;
    const y = 90 - (p / 1.42) * 80;
    return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  const gpuColor = gpuTemp < 70 ? '#4ade80' : gpuTemp < 80 ? '#facc15' : '#ef4444';
  const gpuPct = Math.min(100, ((gpuTemp - 50) / 50) * 100);

  return (
    <div className="w-full h-full grid grid-cols-1 lg:grid-cols-2 gap-4 bg-[#101014] p-4 sm:p-5 rounded-[24px] sm:rounded-[32px] border border-white/5 font-mono text-[10px] sm:text-xs text-[#D7E2EA]">
      <div className="flex flex-col border border-white/10 rounded-2xl p-4 bg-[#0a0a0c] justify-between">
        <span className="text-[9px] uppercase tracking-wider text-[#00f2fe] mb-1">H-PARAMS CONFIG</span>
        <div className="space-y-1.5">
          <div className="flex justify-between border-b border-white/5 pb-1">
            <span className="text-white/40">BASE MODEL:</span>
            <span className="text-white font-bold">LLaMA-3-8B</span>
          </div>
          <div className="flex justify-between border-b border-white/5 pb-1">
            <span className="text-white/40">LORA RANK (r):</span>
            <span className="text-white font-bold">16</span>
          </div>
          <div className="flex justify-between border-b border-white/5 pb-1">
            <span className="text-white/40">LORA ALPHA:</span>
            <span className="text-white font-bold">32</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/40">EPOCH STEP:</span>
            <span className="text-[#00f2fe] font-bold">{epoch} / 10</span>
          </div>
        </div>
        <div className="bg-[#101014] p-2 rounded-lg border border-white/5 text-[9px] text-white/50 mt-2 space-y-2">
          <div>VRAM USAGE: 18.2 GB / 24.0 GB (RTX 4090)</div>
          <div>
            <div className="flex justify-between mb-1">
              <span>GPU TEMP:</span>
              <span style={{ color: gpuColor }}>{gpuTemp}°C</span>
            </div>
            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: gpuColor }}
                animate={{ width: `${gpuPct}%` }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col bg-[#0a0a0c] border border-white/10 rounded-2xl p-4 overflow-hidden h-48 lg:h-auto justify-between">
        <div className="flex justify-between items-center mb-1">
          <span className="text-[9px] uppercase tracking-wider text-yellow-400">Training Loss Curve</span>
          <span className="font-bold text-[#00f2fe]">Loss: {loss}</span>
        </div>
        <div className="flex-1 relative border-b border-[#D7E2EA]/10 border-l overflow-hidden">
          <svg className="absolute inset-0 w-full h-full p-2" viewBox="0 0 100 100" preserveAspectRatio="none">
            <motion.path
              d={pathD}
              fill="none"
              stroke="#00f2fe"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              key={points.length}
            />
            <defs>
              <linearGradient id="lossGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00f2fe" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#00f2fe" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              d={`${pathD} L ${chartW} 90 L 0 90 Z`}
              fill="url(#lossGrad)"
              key={`fill-${points.length}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            />
          </svg>
          <div className="absolute bottom-1 left-2 text-[8px] text-white/30">L = 0.00</div>
          <div className="absolute top-2 left-2 text-[8px] text-white/30">L = 1.50</div>
        </div>
        <div className="text-[9px] text-white/30 text-right mt-1">
          LoRA ADAPTER WEIGHTS REGISTRY: COMMITTED
        </div>
      </div>
    </div>
  );
};

export default FineTuningSimulator;
```

- [ ] **Step 2: Build and commit**

```bash
npm run build 2>&1 | tail -4
git add src/components/simulators/FineTuningSimulator.tsx
git commit -m "feat: upgrade FineTuning with self-drawing loss curve and GPU temp meter"
```

---

## Task 8: AgentSwarmSimulator — traveling dot + node scale spring

**Files:**
- Modify: `src/components/simulators/AgentSwarmSimulator.tsx`

- [ ] **Step 1: Replace `src/components/simulators/AgentSwarmSimulator.tsx`**

```tsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type AgentKey = 'orchestrator' | 'researcher' | 'factchecker' | 'editor';

const LINES: Record<string, { x1: number; y1: number; x2: number; y2: number }> = {
  researcher:   { x1: 50, y1: 50, x2: 50, y2: 15 },
  factchecker:  { x1: 50, y1: 50, x2: 15, y2: 70 },
  editor:       { x1: 50, y1: 50, x2: 85, y2: 70 },
};

const TravelingDot = ({ line, key: _key }: { line: typeof LINES[string]; key: string }) => (
  <motion.circle
    r="3"
    fill="#00f2fe"
    filter="url(#dotGlow)"
    initial={{ cx: line.x1, cy: line.y1, opacity: 1 }}
    animate={{ cx: line.x2, cy: line.y2, opacity: [1, 1, 0] }}
    transition={{ duration: 0.8, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.2 }}
  />
);

const AgentSwarmSimulator = () => {
  const [activeAgent, setActiveAgent] = useState<AgentKey>('orchestrator');

  useEffect(() => {
    const sequence: AgentKey[] = ['orchestrator', 'researcher', 'factchecker', 'orchestrator', 'editor'];
    let step = 0;
    const timer = setInterval(() => {
      step = (step + 1) % sequence.length;
      setActiveAgent(sequence[step]);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const agents: { key: AgentKey; label: string; short: string; pos: string }[] = [
    { key: 'orchestrator', label: 'Orchestrator Agent', short: 'ORCH', pos: 'absolute' },
    { key: 'researcher',   label: 'Researcher Agent',   short: 'RES',  pos: 'absolute top-0' },
    { key: 'factchecker',  label: 'Fact-Checker Agent', short: 'FACT', pos: 'absolute bottom-0 left-0' },
    { key: 'editor',       label: 'Editor Agent',       short: 'EDIT', pos: 'absolute bottom-0 right-0' },
  ];

  const isActive = (key: AgentKey) => activeAgent === key;
  const activeLine = LINES[activeAgent];

  return (
    <div className="w-full h-full grid grid-cols-1 lg:grid-cols-[40%_60%] gap-4 bg-[#101014] p-4 sm:p-5 rounded-[24px] sm:rounded-[32px] border border-white/5 font-mono text-[10px] sm:text-xs text-[#D7E2EA]">
      <div className="flex flex-col border border-white/10 rounded-2xl p-4 bg-[#0a0a0c] justify-between">
        <div>
          <span className="text-[9px] uppercase tracking-wider text-[#00f2fe] mb-1">Swarm Directory</span>
          <div className="space-y-1.5 mt-2">
            {agents.map(({ key, label }) => (
              <motion.div
                key={key}
                animate={isActive(key)
                  ? { backgroundColor: 'rgba(0,242,254,0.08)', color: '#ffffff' }
                  : { backgroundColor: 'transparent', color: 'rgba(255,255,255,0.4)' }
                }
                transition={{ duration: 0.3 }}
                className="flex items-center gap-2 p-1.5 rounded"
              >
                <span className={`h-1.5 w-1.5 rounded-full ${isActive(key) ? 'bg-[#00f2fe] animate-ping' : 'bg-white/20'}`} />
                <span>{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="bg-[#101014] p-1.5 rounded border border-white/5 text-[8px] text-[#00f2fe]/60 mt-2">
          ROUTING METHOD: DYNAMIC TASK GRAPH
        </div>
      </div>
      <div className="flex flex-col bg-[#0a0a0c] border border-white/10 rounded-2xl p-4 items-center justify-center relative min-h-[160px] lg:min-h-0">
        <span className="absolute top-2 left-4 text-[9px] uppercase tracking-wider text-purple-400">Routing Graph</span>
        <div className="relative w-44 h-44 flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
            <defs>
              <filter id="dotGlow">
                <feGaussianBlur stdDeviation="1.5" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            {Object.entries(LINES).map(([agentKey, line]) => (
              <line
                key={agentKey}
                x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2}
                stroke={isActive(agentKey as AgentKey) ? '#00f2fe' : 'rgba(255,255,255,0.1)'}
                strokeWidth="1"
                style={{ transition: 'stroke 0.4s' }}
              />
            ))}
            <AnimatePresence>
              {activeLine && activeAgent !== 'orchestrator' && (
                <TravelingDot key={activeAgent} line={activeLine} />
              )}
            </AnimatePresence>
          </svg>

          {/* Orchestrator center */}
          <motion.div
            animate={isActive('orchestrator') ? { scale: 1.15, boxShadow: '0 0 16px rgba(0,242,254,0.5)' } : { scale: 1, boxShadow: '0 0 0px transparent' }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className={`absolute h-10 w-10 rounded-full flex items-center justify-center text-[9px] font-bold border ${isActive('orchestrator') ? 'bg-[#00f2fe]/20 border-[#00f2fe] text-white' : 'bg-white/[0.02] border-white/15 text-white/40'}`}
          >ORCH</motion.div>

          <motion.div
            animate={isActive('researcher') ? { scale: 1.15, boxShadow: '0 0 12px rgba(0,242,254,0.4)' } : { scale: 1, boxShadow: 'none' }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className={`absolute top-0 h-8 w-8 rounded-full flex items-center justify-center text-[8px] border ${isActive('researcher') ? 'bg-[#00f2fe]/20 border-[#00f2fe] text-white' : 'bg-white/[0.02] border-white/15 text-white/40'}`}
          >RES</motion.div>

          <motion.div
            animate={isActive('factchecker') ? { scale: 1.15, boxShadow: '0 0 12px rgba(0,242,254,0.4)' } : { scale: 1, boxShadow: 'none' }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className={`absolute bottom-0 left-0 h-8 w-8 rounded-full flex items-center justify-center text-[8px] border ${isActive('factchecker') ? 'bg-[#00f2fe]/20 border-[#00f2fe] text-white' : 'bg-white/[0.02] border-white/15 text-white/40'}`}
          >FACT</motion.div>

          <motion.div
            animate={isActive('editor') ? { scale: 1.15, boxShadow: '0 0 12px rgba(0,242,254,0.4)' } : { scale: 1, boxShadow: 'none' }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className={`absolute bottom-0 right-0 h-8 w-8 rounded-full flex items-center justify-center text-[8px] border ${isActive('editor') ? 'bg-[#00f2fe]/20 border-[#00f2fe] text-white' : 'bg-white/[0.02] border-white/15 text-white/40'}`}
          >EDIT</motion.div>
        </div>
      </div>
    </div>
  );
};

export default AgentSwarmSimulator;
```

- [ ] **Step 2: Build and commit**

```bash
npm run build 2>&1 | tail -4
git add src/components/simulators/AgentSwarmSimulator.tsx
git commit -m "feat: upgrade AgentSwarm with traveling dot and spring node scale"
```

---

## Task 9: AboutSection — mouse parallax + multi-color skill tag glow

**Files:**
- Modify: `src/components/AboutSection.tsx`

- [ ] **Step 1: Read current `src/components/AboutSection.tsx` then apply changes**

Add mouse tracking state and handler to the section. Add `useReducedMotion`. Apply parallax to the 4 decorative `motion.div` elements. Apply per-index glow color to skill tags.

Replace the full file with:

```tsx
import { useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import FadeIn from './FadeIn';
import ContactButton from './ContactButton';
import AnimatedText from './AnimatedText';

const ABOUT_TEXT =
  "I'm an AI and Machine Learning Engineer with 3+ years of experience building autonomous multi-agent systems, scalable RAG architectures, computer vision pipelines, and algorithmic trading bots serving 10K+ daily users. I specialize in orchestrating cognitive agents (LangGraph, CrewAI), fine-tuning large models (LLaMA, GPT, Mistral), and deploying robust, low-latency AI backends to scalable cloud architectures. Let's engineer the future of intelligence together!";

const TAG_COLORS = ['#00f2fe', '#a5b4fc', '#4ade80'];

const AboutSection = () => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const prefersReduced = useReducedMotion();

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouse({ x, y });
  }, [prefersReduced]);

  const parallax = (mult: number) => prefersReduced ? {} : {
    x: mouse.x * 20 * mult,
    y: mouse.y * 20 * mult,
  };

  return (
    <section
      id="about"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-5 sm:px-8 md:px-10 py-20"
      onMouseMove={handleMouseMove}
    >
      {/* Top-left decorative ring */}
      <motion.div
        className="pointer-events-none absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[60px] sm:w-[120px] md:w-[160px] opacity-20 md:opacity-40"
        animate={{ rotate: 360, ...parallax(0.5) }}
        transition={{ rotate: { duration: 20, repeat: Infinity, ease: 'linear' }, x: { type: 'spring', stiffness: 80, damping: 20 }, y: { type: 'spring', stiffness: 80, damping: 20 } }}
      >
        <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <circle cx="80" cy="80" r="70" stroke="rgba(0,242,254,0.4)" strokeWidth="1" strokeDasharray="8 6" />
          <circle cx="80" cy="80" r="50" stroke="rgba(0,242,254,0.2)" strokeWidth="0.5" />
          <circle cx="80" cy="10" r="4" fill="rgba(0,242,254,0.6)" />
        </svg>
      </motion.div>

      {/* Bottom-left floating dots */}
      <motion.div
        className="pointer-events-none absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[55px] sm:w-[100px] md:w-[130px] opacity-20 md:opacity-35"
        animate={{ y: [0, -12, 0], ...parallax(0.8) }}
        transition={{ y: { duration: 4, repeat: Infinity, ease: 'easeInOut' }, x: { type: 'spring', stiffness: 80, damping: 20 } }}
      >
        <svg viewBox="0 0 130 130" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <circle cx="30" cy="30" r="6" fill="rgba(0,242,254,0.5)" />
          <circle cx="70" cy="20" r="4" fill="rgba(0,242,254,0.3)" />
          <circle cx="110" cy="50" r="8" fill="rgba(0,242,254,0.2)" />
          <circle cx="50" cy="80" r="5" fill="rgba(0,242,254,0.4)" />
          <circle cx="90" cy="100" r="3" fill="rgba(0,242,254,0.25)" />
        </svg>
      </motion.div>

      {/* Top-right decorative ring */}
      <motion.div
        className="pointer-events-none absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[60px] sm:w-[120px] md:w-[160px] opacity-20 md:opacity-40"
        animate={{ rotate: -360, ...parallax(1.0) }}
        transition={{ rotate: { duration: 25, repeat: Infinity, ease: 'linear' }, x: { type: 'spring', stiffness: 80, damping: 20 }, y: { type: 'spring', stiffness: 80, damping: 20 } }}
      >
        <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect x="20" y="20" width="120" height="120" rx="20" stroke="rgba(165,180,252,0.35)" strokeWidth="1" strokeDasharray="10 5" />
          <rect x="45" y="45" width="70" height="70" rx="10" stroke="rgba(165,180,252,0.18)" strokeWidth="0.5" />
          <circle cx="80" cy="80" r="6" fill="rgba(165,180,252,0.4)" />
        </svg>
      </motion.div>

      {/* Bottom-right floating triangle */}
      <motion.div
        className="pointer-events-none absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[65px] sm:w-[120px] md:w-[160px] opacity-20 md:opacity-35"
        animate={{ y: [0, 14, 0], ...parallax(1.3) }}
        transition={{ y: { duration: 5, repeat: Infinity, ease: 'easeInOut' }, x: { type: 'spring', stiffness: 80, damping: 20 } }}
      >
        <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <polygon points="80,10 150,140 10,140" stroke="rgba(0,242,254,0.25)" strokeWidth="1" fill="none" />
          <polygon points="80,40 120,120 40,120" stroke="rgba(0,242,254,0.12)" strokeWidth="0.5" fill="none" />
          <circle cx="80" cy="10" r="3" fill="rgba(0,242,254,0.5)" />
        </svg>
      </motion.div>

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16 text-center">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-white"
            style={{ fontSize: 'clamp(2.5rem, 11vw, 150px)' }}
          >
            About me
          </h2>
        </FadeIn>

        <div className="flex flex-col items-center gap-12 sm:gap-16 md:gap-20">
          <AnimatedText
            text={ABOUT_TEXT}
            className="font-medium leading-relaxed text-[#D7E2EA]/90 max-w-[720px] text-justify md:text-center px-4"
            style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.35rem)' }}
          />

          <FadeIn delay={0.15} className="w-full max-w-3xl px-4">
            <div className="flex flex-col gap-6 text-left">
              {[
                { label: 'Languages', items: ['Python (5+ yrs)', 'C++', 'SQL', 'JavaScript', 'React', 'HTML5/CSS3'] },
                { label: 'Agent Development', items: ['LangChain', 'LangGraph', 'CrewAI', 'AutoGen', 'Agent Orchestration', 'RLHF Fine-Tuning'] },
                { label: 'LLMs & Memory', items: ['GPT-4 & Claude', 'LLaMA & Mistral', 'BioBERT', 'Zaphir 4B', 'Function Calling', 'Conversation Memory'] },
                { label: 'Production AI/ML', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'OpenCV', 'Model Quantization', 'Pruning', 'A/B Testing'] },
                { label: 'Data & DBs', items: ['Vector DBs', 'Pinecone', 'Chroma', 'PostgreSQL', 'Redis (State)', 'Pandas', 'Real-time Pipelines'] },
                { label: 'Cloud & DevOps', items: ['AWS & Azure', 'Docker', 'Kubernetes', 'FastAPI', 'MLflow', 'CI/CD Pipelines', 'Git/GitHub'] },
              ].map((group) => (
                <div
                  key={group.label}
                  className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 border-b border-[#D7E2EA]/5 pb-4 last:border-0"
                >
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#00f2fe] sm:w-48 sm:shrink-0 sm:text-right drop-shadow-[0_0_8px_rgba(0,242,254,0.15)]">
                    {group.label}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item, itemIndex) => (
                      <FadeIn key={item} delay={itemIndex * 0.05} y={10} duration={0.4}>
                        <motion.span
                          className="rounded-full border border-[#D7E2EA]/10 bg-[#D7E2EA]/[0.02] px-3 py-1 text-xs text-[#D7E2EA]/75 transition-all duration-300 clickable cursor-default"
                          whileHover={prefersReduced ? {} : {
                            scale: 1.05,
                            boxShadow: `0 0 10px ${TAG_COLORS[itemIndex % 3]}40`,
                            borderColor: `${TAG_COLORS[itemIndex % 3]}70`,
                            color: '#ffffff',
                          }}
                        >
                          {item}
                        </motion.span>
                      </FadeIn>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.25}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
```

- [ ] **Step 2: Build and commit**

```bash
npm run build 2>&1 | tail -4
git add src/components/AboutSection.tsx
git commit -m "feat: add mouse parallax to About decoratives and multi-color skill tag glow"
```

---

## Task 10: ContactSection — 3D tilt + shine sweep + footer gradient text

**Files:**
- Modify: `src/components/ContactSection.tsx`

- [ ] **Step 1: Replace full `src/components/ContactSection.tsx`**

```tsx
import { useState, useRef, useCallback } from 'react';
import { Mail, MessageCircle, Linkedin, Github, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import FadeIn from './FadeIn';

interface ContactMethod {
  icon: typeof Mail;
  label: string;
  value: string;
  href: string;
}

const CONTACT_METHODS: ContactMethod[] = [
  { icon: Mail,          label: 'Email',    value: 'jawadaliyousafzai.ai@gmail.com', href: 'mailto:jawadaliyousafzai.ai@gmail.com' },
  { icon: MessageCircle, label: 'WhatsApp', value: '+92 341 350 3377',               href: 'https://wa.me/923413503377' },
  { icon: Linkedin,      label: 'LinkedIn', value: 'in/jawad-ali-yousafzai',         href: 'https://www.linkedin.com/in/jawad-ali-yousafzai-742a76356/' },
  { icon: Github,        label: 'GitHub',   value: '@JawadAliAI',                    href: 'https://github.com/JawadAliAI' },
];

interface TiltCardProps {
  method: ContactMethod;
  i: number;
}

const TiltCard = ({ method, i }: TiltCardProps) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [shineX, setShineX] = useState(-200);
  const [hovered, setHovered] = useState(false);
  const prefersReduced = useReducedMotion();
  const Icon = method.icon;
  const isExternal = method.href.startsWith('http');

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * 8, y: x * -8 });
    setShineX((e.clientX - rect.left) / rect.width * 200 - 100);
  }, [prefersReduced]);

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setShineX(-200);
    setHovered(false);
  };

  return (
    <FadeIn delay={i * 0.1} y={30}>
      <motion.a
        ref={ref}
        href={method.href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        animate={prefersReduced ? {} : { rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        style={{ transformStyle: 'preserve-3d', perspective: 800 }}
        className="group relative flex h-full flex-col justify-between gap-8 sm:gap-10 rounded-[28px] sm:rounded-[32px] border-2 border-[#D7E2EA]/10 bg-[#141418] p-6 sm:p-7 md:p-8 transition-colors duration-300 hover:border-[#00f2fe]/50 hover:bg-[#1a1a24] hover:shadow-[0_0_30px_rgba(0,242,254,0.12)] overflow-hidden"
      >
        {/* Shine sweep */}
        {hovered && !prefersReduced && (
          <div
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background: `linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.06) 50%, transparent 60%)`,
              backgroundSize: '200% 100%',
              backgroundPositionX: `${shineX}%`,
              transition: 'background-position-x 0.1s',
            }}
          />
        )}

        <div className="flex items-start justify-between">
          <div className="rounded-full border border-[#D7E2EA]/10 p-3 sm:p-3.5 transition-colors duration-300 group-hover:border-[#00f2fe]/40">
            <Icon className="text-[#D7E2EA] group-hover:text-[#00f2fe] transition-colors" size={22} strokeWidth={1.5} />
          </div>
          <ArrowUpRight className="text-[#D7E2EA]/40 transition-all duration-300 group-hover:text-[#00f2fe] group-hover:rotate-12" size={22} strokeWidth={1.5} />
        </div>

        <div className="flex flex-col gap-2 sm:gap-3">
          <span className="font-light uppercase tracking-widest text-[#D7E2EA]/50" style={{ fontSize: 'clamp(0.7rem, 1.1vw, 0.9rem)' }}>
            {method.label}
          </span>
          <span className="font-medium text-[#D7E2EA] group-hover:text-white break-all transition-colors" style={{ fontSize: 'clamp(1rem, 1.8vw, 1.25rem)' }}>
            {method.value}
          </span>
        </div>
      </motion.a>
    </FadeIn>
  );
};

const ContactSection = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section id="contact" className="relative w-full bg-[#0C0C0C] px-5 sm:px-8 md:px-10 pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 z-20">
      <FadeIn y={40}>
        <h2
          className="hero-heading text-center font-black uppercase tracking-tight leading-none mb-4 text-white"
          style={{ fontSize: 'clamp(2.5rem, 11vw, 150px)' }}
        >
          Get in touch
        </h2>
      </FadeIn>

      <FadeIn delay={0.15} y={20}>
        <p className="text-center font-light uppercase tracking-widest text-[#D7E2EA]/60 mb-12 sm:mb-16 md:mb-20" style={{ fontSize: 'clamp(0.85rem, 1.4vw, 1.1rem)' }}>
          Pick whichever channel suits you
        </p>
      </FadeIn>

      <div className="mx-auto grid max-w-5xl grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
        {CONTACT_METHODS.map((method, i) => (
          <TiltCard key={method.label} method={method} i={i} />
        ))}
      </div>

      {/* Availability signal */}
      <FadeIn delay={0.3} y={15}>
        <div className="mx-auto max-w-5xl flex justify-center mb-8 mt-20 sm:mt-24 md:mt-28">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.5)] animate-pulse" />
            <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.3em] text-green-400/80">
              Currently available for new AI/ML projects
            </span>
          </div>
        </div>
      </FadeIn>

      {/* Footer */}
      <FadeIn delay={0.4} y={20}>
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 border-t border-[#D7E2EA]/10 pt-8 text-center sm:flex-row sm:justify-between">
          <motion.span
            className="font-light uppercase tracking-widest text-xs font-semibold"
            animate={prefersReduced ? {} : {
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            style={{
              background: 'linear-gradient(90deg, #D7E2EA, #00f2fe, #a5b4fc, #D7E2EA)',
              backgroundSize: '300%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            © 2026 Jawad Ali Yousafzai
          </motion.span>
          <motion.span
            className="font-light uppercase tracking-widest text-xs font-semibold"
            animate={prefersReduced ? {} : {
              backgroundPosition: ['100% 50%', '0% 50%', '100% 50%'],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            style={{
              background: 'linear-gradient(90deg, #D7E2EA, #a5b4fc, #00f2fe, #D7E2EA)',
              backgroundSize: '300%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Designed & built in Islamabad
          </motion.span>
        </div>
      </FadeIn>
    </section>
  );
};

export default ContactSection;
```

- [ ] **Step 2: Build and commit**

```bash
npm run build 2>&1 | tail -4
git add src/components/ContactSection.tsx
git commit -m "feat: add 3D tilt, shine sweep, and gradient footer text to ContactSection"
```

---

## Task 11: Final verification

**Files:** None

- [ ] **Step 1: Run full build**

```bash
cd d:/Portfoilio/harsh-portfolio
npm run build 2>&1 | tail -6
```

Expected: `✓ built in X.XXs` with zero errors.

- [ ] **Step 2: Start dev server and verify**

```bash
npm run dev
```

Open `http://localhost:5173` (or 5174 if 5173 is taken) and check:
1. Cyan scroll progress bar fills as you scroll
2. "Get in touch" CTAs have magnetic pull on hover
3. Hero subtitle types out character by character
4. HUD corner brackets animate in with stagger
5. Hero video has parallax depth on scroll
6. Specialty tags pulse with glow out of sync
7. Project cards tilt in from `rotateX` on scroll
8. Project numbers animate in (odometer roll from below)
9. TradingBot shows candlestick chart, price transitions smoothly
10. MedicalAvatar shows brain ring rotating, messages slide in from right
11. FineTuning loss curve draws itself, GPU meter animates
12. AgentSwarm shows traveling dot along active line, nodes scale on activation
13. About decoratives follow mouse with parallax depth
14. Skill tags glow different colors (cyan/purple/green) on hover
15. Contact cards tilt in 3D on hover with shine sweep
16. Footer text has animated gradient
17. No console errors

- [ ] **Step 3: Final commit**

```bash
git add -A
git commit -m "chore: animation pass 2 complete"
```

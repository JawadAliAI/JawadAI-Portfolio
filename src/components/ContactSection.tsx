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

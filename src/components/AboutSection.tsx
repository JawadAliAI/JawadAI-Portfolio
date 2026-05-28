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

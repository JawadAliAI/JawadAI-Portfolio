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

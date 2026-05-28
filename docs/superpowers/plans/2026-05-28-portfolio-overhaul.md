# Portfolio Comprehensive Overhaul Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Comprehensively improve the Jawad Ali Yousafzai AI/ML portfolio with a loading screen, sticky nav, stats section, animations throughout, local asset replacements for external CDN deps, code splitting, and canvas performance optimisation.

**Architecture:** Single-page React app (Vite + Tailwind + Framer Motion). New components slot into `App.tsx` render order. Simulator sub-components are extracted into `src/components/simulators/`. All animation uses Framer Motion with `useReducedMotion()` guards.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS v3, Framer Motion v12, Lucide React

---

## File Map

| Action | Path |
|--------|------|
| Create | `src/components/LoadingScreen.tsx` |
| Create | `src/components/StickyNav.tsx` |
| Create | `src/components/StatsSection.tsx` |
| Create | `src/components/simulators/TradingBotSimulator.tsx` |
| Create | `src/components/simulators/MedicalAvatarSimulator.tsx` |
| Create | `src/components/simulators/FineTuningSimulator.tsx` |
| Create | `src/components/simulators/AgentSwarmSimulator.tsx` |
| Modify | `src/App.tsx` |
| Modify | `src/index.css` |
| Modify | `src/components/HeroSection.tsx` |
| Modify | `src/components/AboutSection.tsx` |
| Modify | `src/components/ServicesSection.tsx` |
| Modify | `src/components/MarqueeSection.tsx` |
| Modify | `src/components/ProjectsSection.tsx` |
| Modify | `src/components/CanvasBackground.tsx` |
| Modify | `src/components/ContactSection.tsx` |

---

## Task 1: Extract Simulator Components

Split the 4 simulator components out of the monolithic `ProjectsSection.tsx` into focused files before touching anything else.

**Files:**
- Create: `src/components/simulators/TradingBotSimulator.tsx`
- Create: `src/components/simulators/MedicalAvatarSimulator.tsx`
- Create: `src/components/simulators/FineTuningSimulator.tsx`
- Create: `src/components/simulators/AgentSwarmSimulator.tsx`
- Modify: `src/components/ProjectsSection.tsx`

- [ ] **Step 1: Create `src/components/simulators/TradingBotSimulator.tsx`**

```tsx
import { useState, useEffect } from 'react';

const TradingBotSimulator = () => {
  const [logs, setLogs] = useState<string[]>([
    '[SYSTEM] Booting CreaTech trading engine...',
    '[PIPELINE] Ingesting multi-market streams (forex, crypto)...',
  ]);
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

      const diff = (Math.random() - 0.5) * 0.002;
      setPrice((prev) => {
        const next = parseFloat((prev + diff).toFixed(4));
        setDirection(diff > 0 ? 'up' : 'down');
        return next;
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
            <span className={`text-sm font-bold ${direction === 'up' ? 'text-[#00f2fe]' : 'text-red-400'}`}>
              {price} {direction === 'up' ? '▲' : '▼'}
            </span>
          </div>
        </div>
        <div className="h-28 flex items-end gap-1.5 border-b border-[#D7E2EA]/10 pb-1 overflow-hidden">
          {Array.from({ length: 15 }).map((_, i) => {
            const h = Math.floor(Math.random() * 70) + 15;
            return (
              <div
                key={i}
                className="w-full bg-[#00f2fe]/20 rounded-t border-t border-[#00f2fe]/50"
                style={{ height: `${h}%` }}
              />
            );
          })}
        </div>
        <div className="flex justify-between items-center text-[9px] text-white/40 mt-2">
          <span>CRITICAL STOP-LOSS: ACTIVE</span>
          <span>TP: +1.5%</span>
        </div>
      </div>
      <div className="flex flex-col bg-[#0a0a0c] border border-white/10 rounded-2xl p-4 overflow-hidden h-48 lg:h-auto">
        <span className="text-[9px] uppercase tracking-wider text-red-400 mb-2">Decision Logs</span>
        <div className="flex-1 overflow-y-auto space-y-1.5 scrollbar-thin select-none pr-1">
          {logs.map((log, index) => (
            <div key={index} className={`leading-relaxed break-all ${index === 0 ? 'text-[#00f2fe]' : 'text-white/60'}`}>
              {log}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TradingBotSimulator;
```

- [ ] **Step 2: Create `src/components/simulators/MedicalAvatarSimulator.tsx`**

```tsx
import { useState, useEffect } from 'react';

const MedicalAvatarSimulator = () => {
  const [messages, setMessages] = useState([
    { sender: 'AI Doctor', text: 'Hello Jawad. Analyzing bio-telemetry. How are you feeling?' },
    { sender: 'Patient', text: 'Feel mild chest tightness after moderate running.' },
    { sender: 'AI Doctor', text: 'Cross-referencing symptoms via BioClinicalBERT and semantic RAG.' },
  ]);
  const [vitals, setVitals] = useState({ hr: 72, bp: '120/80', temp: '98.6°F' });

  useEffect(() => {
    const vitalInterval = setInterval(() => {
      setVitals({
        hr: Math.floor(Math.random() * 6) + 68,
        bp: `${Math.floor(Math.random() * 5) + 118}/${Math.floor(Math.random() * 3) + 78}`,
        temp: '98.6°F',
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
      const randomResponse = responsePool[Math.floor(Math.random() * responsePool.length)];
      setMessages((prev) => [...prev, { sender: 'AI Doctor', text: randomResponse }]);
    }, 4500);

    return () => {
      clearInterval(vitalInterval);
      clearInterval(chatInterval);
    };
  }, []);

  return (
    <div className="w-full h-full grid grid-cols-1 lg:grid-cols-[35%_65%] gap-4 bg-[#101014] p-4 sm:p-5 rounded-[24px] sm:rounded-[32px] border border-white/5 font-mono text-[10px] sm:text-xs text-[#D7E2EA]">
      <div className="flex flex-col gap-2.5 border border-white/10 rounded-2xl p-4 bg-[#0a0a0c] justify-center">
        <span className="text-[9px] uppercase tracking-wider text-[#00f2fe] mb-1">RAG Diagnostics</span>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between border-b border-white/5 pb-1">
            <span className="text-white/40">HEART RATE:</span>
            <span className="font-bold text-red-400 animate-pulse">{vitals.hr} BPM</span>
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
        <div className="flex-1 overflow-y-auto space-y-2 pr-1 select-none">
          {messages.map((m, index) => (
            <div key={index} className="flex flex-col">
              <span className={`text-[9px] uppercase ${m.sender === 'AI Doctor' ? 'text-[#00f2fe]' : 'text-purple-400'}`}>
                {m.sender}
              </span>
              <p className="text-white/80 leading-relaxed mt-0.5">{m.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MedicalAvatarSimulator;
```

- [ ] **Step 3: Create `src/components/simulators/FineTuningSimulator.tsx`**

```tsx
import { useState, useEffect } from 'react';

const FineTuningSimulator = () => {
  const [epoch, setEpoch] = useState(1);
  const [loss, setLoss] = useState(1.42);
  const [points, setPoints] = useState<number[]>([1.42]);

  useEffect(() => {
    const timer = setInterval(() => {
      setEpoch((prev) => (prev >= 10 ? 1 : prev + 1));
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
        <div className="bg-[#101014] p-2 rounded-lg border border-white/5 text-[9px] text-white/50 mt-2">
          VRAM USAGE: 18.2 GB / 24.0 GB (RTX 4090)
        </div>
      </div>
      <div className="flex flex-col bg-[#0a0a0c] border border-white/10 rounded-2xl p-4 overflow-hidden h-48 lg:h-auto justify-between">
        <div className="flex justify-between items-center mb-1">
          <span className="text-[9px] uppercase tracking-wider text-yellow-400">Training Loss Curve</span>
          <span className="font-bold text-[#00f2fe]">Loss: {loss}</span>
        </div>
        <div className="h-28 flex items-end justify-between border-b border-[#D7E2EA]/10 border-l pb-1 pl-1 overflow-hidden relative">
          <svg className="absolute inset-0 w-full h-full p-2" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path
              d={points.map((p, index) => {
                const x = (index / Math.max(1, points.length - 1)) * 100;
                const y = 90 - (p / 1.42) * 80;
                return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              fill="none"
              stroke="#00f2fe"
              strokeWidth="2"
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

- [ ] **Step 4: Create `src/components/simulators/AgentSwarmSimulator.tsx`**

```tsx
import { useState, useEffect } from 'react';

type AgentKey = 'orchestrator' | 'researcher' | 'factchecker' | 'editor';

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

  const agents: { key: AgentKey; label: string; short: string }[] = [
    { key: 'orchestrator', label: 'Orchestrator Agent', short: 'ORCH' },
    { key: 'researcher', label: 'Researcher Agent', short: 'RES' },
    { key: 'factchecker', label: 'Fact-Checker Agent', short: 'FACT' },
    { key: 'editor', label: 'Editor Agent', short: 'EDIT' },
  ];

  const isActive = (key: AgentKey) => activeAgent === key;

  return (
    <div className="w-full h-full grid grid-cols-1 lg:grid-cols-[40%_60%] gap-4 bg-[#101014] p-4 sm:p-5 rounded-[24px] sm:rounded-[32px] border border-white/5 font-mono text-[10px] sm:text-xs text-[#D7E2EA]">
      <div className="flex flex-col border border-white/10 rounded-2xl p-4 bg-[#0a0a0c] justify-between">
        <div>
          <span className="text-[9px] uppercase tracking-wider text-[#00f2fe] mb-1">Swarm Directory</span>
          <div className="space-y-1.5 mt-2">
            {agents.map(({ key, label }) => (
              <div key={key} className={`flex items-center gap-2 p-1.5 rounded ${isActive(key) ? 'bg-[#00f2fe]/10 text-white' : 'text-white/50'}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${isActive(key) ? 'bg-[#00f2fe] animate-ping' : 'bg-white/20'}`} />
                <span>{label}</span>
              </div>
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
            <line x1="50" y1="50" x2="50" y2="15" stroke={isActive('researcher') ? '#00f2fe' : 'rgba(255,255,255,0.1)'} strokeWidth="1" />
            <line x1="50" y1="50" x2="15" y2="70" stroke={isActive('factchecker') ? '#00f2fe' : 'rgba(255,255,255,0.1)'} strokeWidth="1" />
            <line x1="50" y1="50" x2="85" y2="70" stroke={isActive('editor') ? '#00f2fe' : 'rgba(255,255,255,0.1)'} strokeWidth="1" />
          </svg>
          <div className={`absolute h-10 w-10 rounded-full flex items-center justify-center text-[9px] font-bold border transition-colors duration-500 ${isActive('orchestrator') ? 'bg-[#00f2fe]/20 border-[#00f2fe] text-white shadow-[0_0_12px_rgba(0,242,254,0.3)]' : 'bg-white/[0.02] border-white/15 text-white/40'}`}>ORCH</div>
          <div className={`absolute top-0 h-8 w-8 rounded-full flex items-center justify-center text-[8px] border transition-colors duration-500 ${isActive('researcher') ? 'bg-[#00f2fe]/20 border-[#00f2fe] text-white shadow-[0_0_12px_rgba(0,242,254,0.3)]' : 'bg-white/[0.02] border-white/15 text-white/40'}`}>RES</div>
          <div className={`absolute bottom-0 left-0 h-8 w-8 rounded-full flex items-center justify-center text-[8px] border transition-colors duration-500 ${isActive('factchecker') ? 'bg-[#00f2fe]/20 border-[#00f2fe] text-white shadow-[0_0_12px_rgba(0,242,254,0.3)]' : 'bg-white/[0.02] border-white/15 text-white/40'}`}>FACT</div>
          <div className={`absolute bottom-0 right-0 h-8 w-8 rounded-full flex items-center justify-center text-[8px] border transition-colors duration-500 ${isActive('editor') ? 'bg-[#00f2fe]/20 border-[#00f2fe] text-white shadow-[0_0_12px_rgba(0,242,254,0.3)]' : 'bg-white/[0.02] border-white/15 text-white/40'}`}>EDIT</div>
        </div>
      </div>
    </div>
  );
};

export default AgentSwarmSimulator;
```

- [ ] **Step 5: Update `src/components/ProjectsSection.tsx` — remove simulator definitions, import from simulators/**

Replace the file content with (keeping ProjectCard, ProjectsSection, PROJECTS data — removing the 4 simulator component bodies):

```tsx
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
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

interface ProjectCardProps {
  project: ProjectData;
  index: number;
  total: number;
  containerRef: React.RefObject<HTMLDivElement>;
}

const ProjectCard = ({ project, index, total }: ProjectCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (total - 1 - index) * 0.035;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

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
      className="sticky top-24 md:top-32 h-[85vh] w-full"
      style={{ top: `${96 + index * 30}px` }}
    >
      <motion.article
        style={{ scale }}
        className="group origin-top mx-auto h-full w-full flex flex-col gap-4 sm:gap-5 md:gap-6 rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA]/15 bg-[#0C0C0C]/95 backdrop-blur-md p-4 sm:p-5 md:p-6 hover:border-[#00f2fe]/30 transition-colors duration-500"
      >
        <div className="flex flex-col sm:flex-row items-start sm:justify-between gap-4">
          <div className="flex flex-row items-start gap-4 md:gap-8 min-w-0 w-full">
            <div
              className="shrink-0 font-black text-[#D7E2EA]/85 leading-none transition-all duration-500 group-hover:[text-shadow:0_0_20px_rgba(215,226,234,0.3)]"
              style={{ fontSize: 'clamp(2rem, 7vw, 100px)' }}
            >
              {project.number}
            </div>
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
  const containerRef = useRef<HTMLDivElement>(null);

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
      <div ref={containerRef} className="mx-auto max-w-7xl">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={i}
            total={PROJECTS.length}
            containerRef={containerRef}
          />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
```

- [ ] **Step 6: Commit**

```bash
cd d:/Portfoilio/harsh-portfolio
git add src/components/simulators/ src/components/ProjectsSection.tsx
git commit -m "refactor: extract simulator components into simulators/ directory"
```

---

## Task 2: Create `LoadingScreen.tsx`

**Files:**
- Create: `src/components/LoadingScreen.tsx`

- [ ] **Step 1: Create `src/components/LoadingScreen.tsx`**

```tsx
import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const LETTERS = 'JAWAD ALI YOUSAFZAI'.split('');

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [visible, setVisible] = useState(true);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) {
      onComplete();
      return;
    }
    const timer = setTimeout(() => setVisible(false), 2200);
    return () => clearTimeout(timer);
  }, [prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#08080B]"
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={() => { if (!visible) onComplete(); }}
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
```

- [ ] **Step 2: Commit**

```bash
git add src/components/LoadingScreen.tsx
git commit -m "feat: add LoadingScreen component with letter stagger and progress bar"
```

---

## Task 3: Create `StickyNav.tsx`

**Files:**
- Create: `src/components/StickyNav.tsx`

- [ ] **Step 1: Create `src/components/StickyNav.tsx`**

```tsx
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
```

- [ ] **Step 2: Add the hero sentinel div to `src/components/HeroSection.tsx`**

Find the opening `<section` tag in HeroSection and add `id="hero-sentinel"` as a sibling div at the very bottom of the section (just before the closing `</section>`):

```tsx
{/* Sentinel for StickyNav IntersectionObserver */}
<div id="hero-sentinel" className="absolute bottom-0 left-0 h-px w-full pointer-events-none" />
```

- [ ] **Step 3: Commit**

```bash
git add src/components/StickyNav.tsx src/components/HeroSection.tsx
git commit -m "feat: add StickyNav with glassmorphism, spring animation, resume download"
```

---

## Task 4: Create `StatsSection.tsx`

**Files:**
- Create: `src/components/StatsSection.tsx`

- [ ] **Step 1: Create `src/components/StatsSection.tsx`**

```tsx
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import FadeIn from './FadeIn';

interface Stat {
  value: number;
  suffix: string;
  prefix: string;
  label: string;
}

const STATS: Stat[] = [
  { value: 3, suffix: '+', prefix: '', label: 'Years Experience' },
  { value: 10, suffix: 'K+', prefix: '', label: 'Daily Users Served' },
  { value: 20, suffix: '+', prefix: '', label: 'AI Agents Built' },
  { value: 80, suffix: '%', prefix: '', label: 'GPU Cost Reduction' },
];

const useCountUp = (target: number, duration: number, active: boolean, reduced: boolean) => {
  const [count, setCount] = useState(0);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (!active) return;
    if (reduced) { setCount(target); return; }

    const start = performance.now();
    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) frameRef.current = requestAnimationFrame(step);
    };
    frameRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameRef.current);
  }, [active, target, duration, reduced]);

  return count;
};

const StatCard = ({ stat, index, active }: { stat: Stat; index: number; active: boolean }) => {
  const prefersReduced = useReducedMotion() ?? false;
  const count = useCountUp(stat.value, 1800, active, prefersReduced);

  return (
    <FadeIn delay={index * 0.1} y={30}>
      <div className="group flex flex-col items-center gap-3 p-8 rounded-[28px] border border-[#D7E2EA]/8 bg-[#141418] transition-all duration-300 hover:border-[#00f2fe]/30 hover:shadow-[0_0_30px_rgba(0,242,254,0.08)]">
        <span
          className="font-black text-white leading-none"
          style={{ fontFamily: 'Kanit, sans-serif', fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          {stat.prefix}{count}{stat.suffix}
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D7E2EA]/50 text-center">
          {stat.label}
        </span>
      </div>
    </FadeIn>
  );
};

const StatsSection = () => {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setActive(true); },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-16 sm:py-20 z-20"
    >
      <div className="mx-auto max-w-5xl grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {STATS.map((stat, i) => (
          <StatCard key={stat.label} stat={stat} index={i} active={active} />
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
```

- [ ] **Step 2: Commit**

```bash
git add src/components/StatsSection.tsx
git commit -m "feat: add StatsSection with count-up animation on viewport entry"
```

---

## Task 5: Update `HeroSection.tsx` — availability badge + resume button

**Files:**
- Modify: `src/components/HeroSection.tsx`

- [ ] **Step 1: Add availability badge after the tags `FadeIn` block**

Locate the `FadeIn` block that renders the tags array (after `delay={0.85}`). Immediately after its closing `</FadeIn>`, add:

```tsx
<FadeIn delay={1.0} y={20}>
  <div className="mt-5 flex items-center gap-2.5 status-badge">
    <motion.span
      className="h-2.5 w-2.5 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]"
      animate={{ scale: [1, 1.25, 1] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    />
    <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.3em] text-green-400/90">
      Open to Work · 2026
    </span>
  </div>
</FadeIn>
```

Make sure `motion` is imported from `framer-motion` at the top of the file (add if missing):
```tsx
import { motion } from 'framer-motion';
```

- [ ] **Step 2: Add resume download button in the bottom-bar controls area**

Locate the `FadeIn` block at `delay={1.0}` that wraps the mute button area. Inside the `flex items-center gap-6` div, add the resume button before the mute button:

```tsx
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
```

- [ ] **Step 3: Commit**

```bash
git add src/components/HeroSection.tsx
git commit -m "feat: add availability badge and resume download to HeroSection"
```

---

## Task 6: Update `AboutSection.tsx` — remove Figma CDN icons, stagger skill tags

**Files:**
- Modify: `src/components/AboutSection.tsx`

- [ ] **Step 1: Replace the 4 external `<img>` FadeIn blocks with CSS/SVG decorative elements**

Remove all 4 `<FadeIn>` blocks that contain `<img src="https://shrug-person-78902957.figma.site/...">`.

Replace with these 4 decorative Framer Motion elements (place them at the same absolute positions):

```tsx
{/* Top-left decorative ring */}
<motion.div
  className="pointer-events-none absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[60px] sm:w-[120px] md:w-[160px] opacity-20 md:opacity-40"
  animate={{ rotate: 360 }}
  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
>
  <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <circle cx="80" cy="80" r="70" stroke="rgba(0,242,254,0.4)" strokeWidth="1" strokeDasharray="8 6" />
    <circle cx="80" cy="80" r="50" stroke="rgba(0,242,254,0.2)" strokeWidth="0.5" />
    <circle cx="80" cy="10" r="4" fill="rgba(0,242,254,0.6)" />
  </svg>
</motion.div>

{/* Bottom-left decorative floating dots */}
<motion.div
  className="pointer-events-none absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[55px] sm:w-[100px] md:w-[130px] opacity-20 md:opacity-35"
  animate={{ y: [0, -12, 0] }}
  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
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
  animate={{ rotate: -360 }}
  transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
>
  <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect x="20" y="20" width="120" height="120" rx="20" stroke="rgba(165,180,252,0.35)" strokeWidth="1" strokeDasharray="10 5" />
    <rect x="45" y="45" width="70" height="70" rx="10" stroke="rgba(165,180,252,0.18)" strokeWidth="0.5" />
    <circle cx="80" cy="80" r="6" fill="rgba(165,180,252,0.4)" />
  </svg>
</motion.div>

{/* Bottom-right decorative floating dots */}
<motion.div
  className="pointer-events-none absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[65px] sm:w-[120px] md:w-[160px] opacity-20 md:opacity-35"
  animate={{ y: [0, 14, 0] }}
  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
>
  <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <polygon points="80,10 150,140 10,140" stroke="rgba(0,242,254,0.25)" strokeWidth="1" fill="none" />
    <polygon points="80,40 120,120 40,120" stroke="rgba(0,242,254,0.12)" strokeWidth="0.5" fill="none" />
    <circle cx="80" cy="10" r="3" fill="rgba(0,242,254,0.5)" />
  </svg>
</motion.div>
```

Add `motion` import at the top:
```tsx
import { motion } from 'framer-motion';
```

- [ ] **Step 2: Add stagger to skill tags**

Find the `.map((group) => ...)` block that renders skill groups. Inside the inner `.map((item) => ...)`, change the `<span>` to be wrapped in a `<FadeIn>` with a staggered delay:

```tsx
{group.items.map((item, itemIndex) => (
  <FadeIn key={item} delay={itemIndex * 0.05} y={10} duration={0.4}>
    <span className="rounded-full border border-[#D7E2EA]/10 bg-[#D7E2EA]/[0.02] px-3 py-1 text-xs text-[#D7E2EA]/75 hover:border-[#00f2fe]/45 hover:bg-[#00f2fe]/5 hover:text-white transition-all duration-300 clickable hover:scale-105">
      {item}
    </span>
  </FadeIn>
))}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/AboutSection.tsx
git commit -m "feat: replace Figma CDN icons with CSS/SVG decoratives, stagger skill tags"
```

---

## Task 7: Update `ServicesSection.tsx` — slide-from-left animation

**Files:**
- Modify: `src/components/ServicesSection.tsx`

- [ ] **Step 1: Add `x: -40` to each service row FadeIn**

Find the `.map((service, i) => ...)` block. Change each `<FadeIn>` to include `x={-40}`:

```tsx
{SERVICES.map((service, i) => (
  <FadeIn key={service.number} delay={i * 0.1} y={20} x={-40}>
    <div className="flex flex-row items-start gap-6 sm:gap-10 md:gap-14 py-8 sm:py-10 md:py-12 border-t border-[#0C0C0C]/15 last:border-b">
      {/* existing content unchanged */}
    </div>
  </FadeIn>
))}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/ServicesSection.tsx
git commit -m "feat: add slide-from-left entrance animation to service rows"
```

---

## Task 8: Update `MarqueeSection.tsx` — replace external GIFs with local screenshots

**Files:**
- Modify: `src/components/MarqueeSection.tsx`

- [ ] **Step 1: Replace the `IMAGES` array and update image dimensions**

Replace the entire `IMAGES` constant and the `ROW_ONE` / `ROW_TWO` splits:

```tsx
const IMAGES = [
  '/Forge.png',
  '/Forge1.png',
  '/Forge2.png',
  '/lawlab.png',
  '/lawlab1.png',
  '/lawlab2.png',
  '/notch-hero.png',
  '/notch-mockup.png',
  '/notch-pricing.png',
  '/resumeiq-hero.png',
  '/resumeiq-feedback.png',
  '/resumeiq-score.png',
];

const ROW_ONE = IMAGES.slice(0, 6);
const ROW_TWO = IMAGES.slice(6);
```

- [ ] **Step 2: Add hover zoom to images in the `Row` component**

In the `Row` component, find the inner `<img>` element and add hover zoom classes:

```tsx
<img
  src={src}
  alt=""
  loading="lazy"
  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
  draggable={false}
/>
```

- [ ] **Step 3: Commit**

```bash
git add src/components/MarqueeSection.tsx
git commit -m "fix: replace external GIF URLs with local project screenshots in MarqueeSection"
```

---

## Task 9: Optimise `CanvasBackground.tsx` — spatial grid + mobile fallback

**Files:**
- Modify: `src/components/CanvasBackground.tsx`

- [ ] **Step 1: Rewrite `src/components/CanvasBackground.tsx` with spatial grid and mobile fallback**

```tsx
import { useEffect, useRef } from 'react';

const isTouchDevice = () => typeof window !== 'undefined' && 'ontouchstart' in window;

const CanvasBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (isTouchDevice()) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Particle[] = [];
    const particleCount = Math.min(Math.floor((width * height) / 9000), 100);
    const connectionDistance = 120;
    const mouse = { x: -1000, y: -1000, active: false };

    class Particle {
      x: number; y: number; vx: number; vy: number; radius: number;
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 1.5 + 1;
      }
      update() {
        this.x += this.vx; this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
        if (mouse.active) {
          const dx = mouse.x - this.x, dy = mouse.y - this.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 200) { this.x += dx * 0.005; this.y += dy * 0.005; }
        }
      }
      draw(c: CanvasRenderingContext2D) {
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        c.fillStyle = 'rgba(215, 226, 234, 0.4)';
        c.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) particles.push(new Particle());

    // Spatial grid helpers
    const cellSize = connectionDistance;
    const cellKey = (cx: number, cy: number) => `${cx},${cy}`;

    const buildGrid = () => {
      const grid = new Map<string, Particle[]>();
      for (const p of particles) {
        const cx = Math.floor(p.x / cellSize);
        const cy = Math.floor(p.y / cellSize);
        const key = cellKey(cx, cy);
        if (!grid.has(key)) grid.set(key, []);
        grid.get(key)!.push(p);
      }
      return grid;
    };

    const getNeighbors = (grid: Map<string, Particle[]>, p: Particle) => {
      const cx = Math.floor(p.x / cellSize);
      const cy = Math.floor(p.y / cellSize);
      const neighbors: Particle[] = [];
      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          const cell = grid.get(cellKey(cx + dx, cy + dy));
          if (cell) neighbors.push(...cell);
        }
      }
      return neighbors;
    };

    let resizeFrame: number;
    const handleResize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      });
    };

    const handleMouseMove = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true; };
    const handleMouseLeave = () => { mouse.active = false; mouse.x = -1000; mouse.y = -1000; };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => { p.update(); p.draw(ctx); });

      const grid = buildGrid();
      const seen = new Set<string>();

      for (const pi of particles) {
        const neighbors = getNeighbors(grid, pi);
        for (const pj of neighbors) {
          if (pi === pj) continue;
          const pairKey = pi.x < pj.x ? `${pi.x},${pi.y}-${pj.x},${pj.y}` : `${pj.x},${pj.y}-${pi.x},${pi.y}`;
          if (seen.has(pairKey)) continue;
          seen.add(pairKey);
          const dist = Math.hypot(pi.x - pj.x, pi.y - pj.y);
          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * 0.12;
            ctx.beginPath(); ctx.moveTo(pi.x, pi.y); ctx.lineTo(pj.x, pj.y);
            ctx.strokeStyle = `rgba(215, 226, 234, ${alpha})`; ctx.lineWidth = 0.5; ctx.stroke();
          }
        }

        if (mouse.active) {
          const distToMouse = Math.hypot(pi.x - mouse.x, pi.y - mouse.y);
          if (distToMouse < 180) {
            const alpha = (1 - distToMouse / 180) * 0.18;
            ctx.beginPath(); ctx.moveTo(pi.x, pi.y); ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(0, 242, 254, ${alpha})`; ctx.lineWidth = 0.6; ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      cancelAnimationFrame(resizeFrame);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Mobile: CSS radial-gradient animated background instead of canvas
  if (isTouchDevice()) {
    return (
      <div
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,242,254,0.03) 0%, transparent 70%)',
          animation: 'mobileBg 8s ease-in-out infinite alternate',
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[1] h-full w-full opacity-[0.25]"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default CanvasBackground;
```

- [ ] **Step 2: Add `@keyframes mobileBg` to `src/index.css`** (done in Task 11 below — skip for now)

- [ ] **Step 3: Commit**

```bash
git add src/components/CanvasBackground.tsx
git commit -m "perf: optimise CanvasBackground with spatial grid, add mobile CSS fallback"
```

---

## Task 10: Update `ContactSection.tsx` — availability signal + card ripple glow

**Files:**
- Modify: `src/components/ContactSection.tsx`

- [ ] **Step 1: Add availability signal above footer copyright**

Find the footer `<div>` that contains the copyright spans. Add above it:

```tsx
<FadeIn delay={0.3} y={15}>
  <div className="mx-auto max-w-5xl flex justify-center mb-8">
    <div className="flex items-center gap-2.5">
      <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.5)] animate-pulse" />
      <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.3em] text-green-400/80">
        Currently available for new AI/ML projects
      </span>
    </div>
  </div>
</FadeIn>
```

- [ ] **Step 2: Add ripple glow to contact card hover**

Find the `<a>` element in the `CONTACT_METHODS.map(...)` block. Add `hover:shadow-[0_0_30px_rgba(0,242,254,0.12)]` to its className:

```tsx
className="group relative flex h-full flex-col justify-between gap-8 sm:gap-10 rounded-[28px] sm:rounded-[32px] border-2 border-[#D7E2EA]/10 bg-[#141418] p-6 sm:p-7 md:p-8 transition-all duration-300 hover:border-[#00f2fe]/50 hover:bg-[#1a1a24] hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(0,242,254,0.12)]"
```

- [ ] **Step 3: Commit**

```bash
git add src/components/ContactSection.tsx
git commit -m "feat: add availability signal and ripple glow to ContactSection"
```

---

## Task 11: Update `index.css` — keyframes and reduced-motion

**Files:**
- Modify: `src/index.css`

- [ ] **Step 1: Add keyframes and reduced-motion block**

Append to the end of `src/index.css`:

```css
/* Mobile canvas fallback animation */
@keyframes mobileBg {
  0% { background-position: 30% 50%; }
  100% { background-position: 70% 50%; }
}

/* Stat card shimmer border */
@keyframes shimmer {
  0% { box-shadow: 0 0 0 0 rgba(0, 242, 254, 0); }
  50% { box-shadow: 0 0 20px 2px rgba(0, 242, 254, 0.08); }
  100% { box-shadow: 0 0 0 0 rgba(0, 242, 254, 0); }
}

/* Availability badge */
.status-badge {
  display: inline-flex;
  align-items: center;
}

/* Respect reduced-motion preference */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add src/index.css
git commit -m "style: add keyframes for mobileBg, shimmer; add reduced-motion media query"
```

---

## Task 12: Wire everything into `App.tsx`

**Files:**
- Modify: `src/App.tsx`

- [ ] **Step 1: Rewrite `src/App.tsx`**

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

- [ ] **Step 2: Commit**

```bash
git add src/App.tsx
git commit -m "feat: wire LoadingScreen, StickyNav, StatsSection into App"
```

---

## Task 13: Final verification

- [ ] **Step 1: Run dev server and verify the full flow**

```bash
cd d:/Portfoilio/harsh-portfolio
npm run dev
```

Open `http://localhost:5173` and check:
1. LoadingScreen plays on first load, letters stagger in, progress bar sweeps, screen dissolves up
2. Refreshing skips LoadingScreen (sessionStorage guard)
3. HeroSection shows availability badge (green pulsing dot) and Resume download button
4. Scrolling past hero reveals StickyNav sliding down from top
5. StickyNav Resume button downloads the PDF
6. AboutSection has CSS/SVG decorative shapes instead of broken external images; skill tags stagger in
7. StatsSection counters count up from 0 when scrolled into view
8. ServicesSection rows slide in from the left
9. MarqueeSection shows local project screenshots (Forge, lawlab, notch, resumeiq)
10. ProjectsSection cards still work with simulators running
11. ContactSection shows availability signal above footer
12. No console errors

- [ ] **Step 2: Run build to verify no TypeScript errors**

```bash
npm run build
```

Expected: Build completes with no errors. Output in `dist/`.

- [ ] **Step 3: Final commit**

```bash
git add -A
git commit -m "chore: portfolio overhaul complete — loading screen, sticky nav, stats, animations, local assets, code split"
```

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type AgentKey = 'orchestrator' | 'researcher' | 'factchecker' | 'editor';

const LINES: Record<string, { x1: number; y1: number; x2: number; y2: number }> = {
  researcher:   { x1: 50, y1: 50, x2: 50, y2: 15 },
  factchecker:  { x1: 50, y1: 50, x2: 15, y2: 70 },
  editor:       { x1: 50, y1: 50, x2: 85, y2: 70 },
};

const TravelingDot = ({ line }: { line: typeof LINES[string] }) => (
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

  const agents: { key: AgentKey; label: string }[] = [
    { key: 'orchestrator', label: 'Orchestrator Agent' },
    { key: 'researcher',   label: 'Researcher Agent' },
    { key: 'factchecker',  label: 'Fact-Checker Agent' },
    { key: 'editor',       label: 'Editor Agent' },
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

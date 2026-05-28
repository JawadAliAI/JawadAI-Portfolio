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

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

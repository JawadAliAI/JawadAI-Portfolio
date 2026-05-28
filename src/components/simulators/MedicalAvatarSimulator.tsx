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

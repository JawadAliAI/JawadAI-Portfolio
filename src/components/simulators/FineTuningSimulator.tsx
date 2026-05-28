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

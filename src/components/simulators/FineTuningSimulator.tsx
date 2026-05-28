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

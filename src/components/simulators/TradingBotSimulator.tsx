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

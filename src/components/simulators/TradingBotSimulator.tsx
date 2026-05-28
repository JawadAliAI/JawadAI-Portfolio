import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Candle {
  open: number;
  close: number;
  high: number;
  low: number;
}

const generateCandle = (prev: number): Candle => {
  const open = prev;
  const change = (Math.random() - 0.48) * 0.008;
  const close = parseFloat((open + change).toFixed(4));
  const high = parseFloat((Math.max(open, close) + Math.random() * 0.002).toFixed(4));
  const low = parseFloat((Math.min(open, close) - Math.random() * 0.002).toFixed(4));
  return { open, close, high, low };
};

const CandlestickChart = ({ candles }: { candles: Candle[] }) => {
  const chartH = 96;
  const allPrices = candles.flatMap(c => [c.high, c.low]);
  const minP = Math.min(...allPrices);
  const maxP = Math.max(...allPrices);
  const range = maxP - minP || 0.001;
  const toY = (p: number) => chartH - ((p - minP) / range) * (chartH - 8) - 4;
  const candleW = 10;
  const gap = 4;

  return (
    <svg width="100%" height={chartH} className="w-full">
      {candles.map((c, i) => {
        const x = i * (candleW + gap) + candleW / 2;
        const isGreen = c.close >= c.open;
        const color = isGreen ? '#00f2fe' : '#ef4444';
        const bodyTop = toY(Math.max(c.open, c.close));
        const bodyH = Math.max(2, Math.abs(toY(c.open) - toY(c.close)));
        return (
          <g key={i}>
            <line x1={x} y1={toY(c.high)} x2={x} y2={toY(c.low)} stroke={color} strokeWidth="1" strokeOpacity="0.5" />
            <motion.rect
              x={x - candleW / 2}
              y={bodyTop}
              width={candleW}
              height={bodyH}
              fill={color}
              fillOpacity="0.8"
              initial={{ scaleY: 0, originY: 1 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              style={{ transformOrigin: `${x}px ${bodyTop + bodyH}px` }}
            />
          </g>
        );
      })}
    </svg>
  );
};

const TradingBotSimulator = () => {
  const [logs, setLogs] = useState<string[]>([
    '[SYSTEM] Booting CreaTech trading engine...',
    '[PIPELINE] Ingesting multi-market streams (forex, crypto)...',
  ]);
  const [candles, setCandles] = useState<Candle[]>(() => {
    const initial: Candle[] = [];
    let price = 1.0924;
    for (let i = 0; i < 8; i++) {
      const c = generateCandle(price);
      initial.push(c);
      price = c.close;
    }
    return initial;
  });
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

      setCandles(prev => {
        const last = prev[prev.length - 1];
        const newCandle = generateCandle(last.close);
        setPrice(newCandle.close);
        setDirection(newCandle.close >= newCandle.open ? 'up' : 'down');
        return [...prev.slice(-7), newCandle];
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
            <motion.span
              key={price}
              className={`text-sm font-bold transition-colors duration-300 ${direction === 'up' ? 'text-[#00f2fe]' : 'text-red-400'}`}
              initial={{ opacity: 0.6, y: direction === 'up' ? 4 : -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              {price} {direction === 'up' ? '▲' : '▼'}
            </motion.span>
          </div>
        </div>
        <div className="h-28 overflow-hidden mt-2">
          <CandlestickChart candles={candles} />
        </div>
        <div className="flex justify-between items-center text-[9px] text-white/40 mt-2">
          <span>CRITICAL STOP-LOSS: ACTIVE</span>
          <span>TP: +1.5%</span>
        </div>
      </div>
      <div className="flex flex-col bg-[#0a0a0c] border border-white/10 rounded-2xl p-4 overflow-hidden h-48 lg:h-auto">
        <span className="text-[9px] uppercase tracking-wider text-red-400 mb-2">Decision Logs</span>
        <div className="flex-1 overflow-y-auto space-y-1.5 scrollbar-thin select-none pr-1">
          <AnimatePresence initial={false}>
            {logs.map((log, index) => (
              <motion.div
                key={log}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className={`leading-relaxed break-all ${index === 0 ? 'text-[#00f2fe]' : 'text-white/60'}`}
              >
                {log}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default TradingBotSimulator;

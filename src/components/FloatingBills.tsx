import { motion } from 'motion/react';

interface BillSpec {
  id: number;
  label: string;
  left: string;
  top: string;
  size: number;
  rotate: number;
  duration: number;
  delay: number;
  driftY: number;
  driftX: number;
}

const BILLS: BillSpec[] = [
  { id: 1, label: '$100', left: '3%', top: '10%', size: 80, rotate: -18, duration: 8.5, delay: 0, driftY: -26, driftX: 14 },
  { id: 2, label: '₹500', left: '85%', top: '9%', size: 84, rotate: 14, duration: 10.5, delay: 0.4, driftY: 28, driftX: -12 },
  { id: 3, label: '₹', left: '11%', top: '44%', size: 64, rotate: 22, duration: 9.5, delay: 0.9, driftY: -22, driftX: 16 },
  { id: 4, label: '$', left: '90%', top: '42%', size: 68, rotate: -14, duration: 11, delay: 0.2, driftY: 24, driftX: -15 },
  { id: 5, label: '$100', left: '5%', top: '79%', size: 82, rotate: -8, duration: 10, delay: 0.6, driftY: -30, driftX: 10 },
  { id: 6, label: '₹500', left: '80%', top: '77%', size: 78, rotate: 12, duration: 9, delay: 1.1, driftY: -24, driftX: -12 },
  { id: 7, label: '$', left: '30%', top: '5%', size: 54, rotate: 10, duration: 12, delay: 0.3, driftY: 18, driftX: 10 },
  { id: 8, label: '₹', left: '63%', top: '87%', size: 60, rotate: -20, duration: 10.8, delay: 0.7, driftY: -20, driftX: -14 },
  { id: 9, label: '$100', left: '51%', top: '14%', size: 58, rotate: -12, duration: 13, delay: 1.4, driftY: 16, driftX: 12 },
  { id: 10, label: '₹500', left: '25%', top: '86%', size: 64, rotate: 18, duration: 11.5, delay: 0.5, driftY: -22, driftX: 10 },
  { id: 11, label: '$', left: '72%', top: '22%', size: 52, rotate: 24, duration: 12.2, delay: 1.0, driftY: 20, driftX: -10 },
  { id: 12, label: '₹', left: '43%', top: '74%', size: 56, rotate: -6, duration: 9.8, delay: 1.3, driftY: -18, driftX: 12 },
  { id: 13, label: '₹', left: '19%', top: '24%', size: 54, rotate: -24, duration: 11.2, delay: 0.8, driftY: 18, driftX: 10 },
  { id: 14, label: '$', left: '76%', top: '58%', size: 58, rotate: 16, duration: 10.2, delay: 1.6, driftY: -20, driftX: -12 },
];

const COINS = [
  { id: 1, symbol: '$', left: '16%', top: '64%', size: 30, dur: 6.5, delay: 0 },
  { id: 2, symbol: '₹', left: '88%', top: '28%', size: 34, dur: 7.4, delay: 0.9 },
  { id: 3, symbol: '$', left: '46%', top: '8%', size: 28, dur: 8.2, delay: 0.4 },
  { id: 4, symbol: '₹', left: '54%', top: '84%', size: 32, dur: 7.1, delay: 1.2 },
  { id: 5, symbol: '$', left: '28%', top: '34%', size: 24, dur: 6.8, delay: 1.7 },
  { id: 6, symbol: '₹', left: '68%', top: '66%', size: 26, dur: 8.0, delay: 0.6 },
];

const SPARKS = [
  { id: 1, left: '14%', size: 3, dur: 7, delay: 0 },
  { id: 2, left: '24%', size: 4, dur: 9, delay: 1.5 },
  { id: 3, left: '37%', size: 2.5, dur: 8, delay: 0.8 },
  { id: 4, left: '49%', size: 3.5, dur: 10, delay: 2.2 },
  { id: 5, left: '61%', size: 3, dur: 7.5, delay: 1.1 },
  { id: 6, left: '74%', size: 4, dur: 9.5, delay: 0.4 },
  { id: 7, left: '84%', size: 2.5, dur: 8.5, delay: 1.9 },
  { id: 8, left: '93%', size: 3, dur: 7.2, delay: 2.6 },
  { id: 9, left: '8%', size: 3.5, dur: 10.5, delay: 3.0 },
  { id: 10, left: '44%', size: 2.5, dur: 8.2, delay: 2.0 },
];

export function FloatingBills() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      style={{ perspective: 900 }}
      aria-hidden="true"
    >
      {/* Slowly pulsing golden ambient backdrop orbs */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.12, 0.19, 0.12] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 left-1/2 h-[440px] w-[660px] -translate-x-1/2 rounded-full bg-yellow-400 blur-[130px]"
      />
      <motion.div
        animate={{ scale: [1.05, 0.92, 1.05], opacity: [0.06, 0.12, 0.06] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-32 right-0 h-[380px] w-[500px] rounded-full bg-amber-500 blur-[130px]"
      />

      {/* Rising golden dust sparks */}
      {SPARKS.map((sp) => (
        <motion.div
          key={`sp-${sp.id}`}
          initial={{ y: '105vh', opacity: 0 }}
          animate={{ y: '-10vh', opacity: [0, 0.9, 0.6, 0] }}
          transition={{
            duration: sp.dur,
            delay: sp.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ left: sp.left, width: sp.size, height: sp.size }}
          className="absolute rounded-full bg-yellow-300 shadow-[0_0_10px_#FACC15]"
        />
      ))}

      {/* Spinning glowing gold coins */}
      {COINS.map((coin) => (
        <motion.div
          key={`coin-${coin.id}`}
          animate={{
            y: [0, -14, 0],
            rotateY: [0, 360],
            opacity: [0.22, 0.42, 0.22],
          }}
          transition={{
            duration: coin.dur,
            delay: coin.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: coin.left,
            top: coin.top,
            width: coin.size,
            height: coin.size,
          }}
          className="absolute flex items-center justify-center rounded-full border-2 border-yellow-400/70 bg-gradient-to-br from-yellow-300/25 via-yellow-500/15 to-amber-700/20 shadow-[0_0_18px_-2px_rgba(250,204,21,0.65)]"
        >
          <span className="font-mono text-xs font-bold text-yellow-200 drop-shadow-[0_0_6px_#FACC15]">
            {coin.symbol}
          </span>
        </motion.div>
      ))}

      {/* 3D floating $100 and ₹500 dollar/rupee bills */}
      {BILLS.map((bill) => (
        <motion.div
          key={bill.id}
          initial={{ y: 0, x: 0, rotate: bill.rotate, rotateY: 0, opacity: 0.2 }}
          animate={{
            y: [0, bill.driftY, 0],
            x: [0, bill.driftX, 0],
            rotate: [bill.rotate, bill.rotate + 9, bill.rotate],
            rotateY: [0, 26, 0, -24, 0],
            opacity: [0.16, 0.34, 0.16],
          }}
          transition={{
            duration: bill.duration,
            delay: bill.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: bill.left,
            top: bill.top,
            width: bill.size,
            height: bill.size * 0.5,
          }}
          className="absolute flex items-center justify-center rounded-md border border-yellow-400/60 bg-gradient-to-br from-yellow-400/[0.11] to-amber-500/[0.04] shadow-[0_0_24px_-4px_rgba(250,204,21,0.58)]"
        >
          <div className="flex h-[76%] w-[86%] items-center justify-center rounded-[3px] border border-dashed border-yellow-400/45">
            <span className="font-mono text-[11px] font-bold tracking-tight text-yellow-300 drop-shadow-[0_0_8px_rgba(250,204,21,0.95)]">
              {bill.label}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

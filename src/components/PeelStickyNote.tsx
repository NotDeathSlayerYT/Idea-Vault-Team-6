import { ReactNode, useState } from 'react';
import { motion } from 'motion/react';

interface PeelStickyNoteProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  explanation: ReactNode;
  accent?: 'gold' | 'orange';
  onToggle?: (peeled: boolean) => void;
  minHeight?: string;
}

const SPIRAL_RINGS = [0, 1, 2, 3, 4, 5, 6];

export function PeelStickyNote({
  kicker = 'Tap to peel off',
  title,
  subtitle,
  explanation,
  accent = 'gold',
  onToggle,
  minHeight = 'min-h-[158px]',
}: PeelStickyNoteProps) {
  const [peeled, setPeeled] = useState(false);

  const handleToggle = () => {
    const next = !peeled;
    setPeeled(next);
    onToggle?.(next);
  };

  const isGold = accent === 'gold';
  const ringBorder = isGold ? 'border-yellow-400/80' : 'border-orange-400/80';
  const accentText = isGold ? 'text-yellow-400' : 'text-orange-400';

  return (
    <div
      className={`relative w-full pt-3 select-none ${minHeight}`}
      style={{ perspective: 1000 }}
    >
      {/* Spiral wire binding along top edge */}
      <div
        className="pointer-events-none absolute inset-x-4 top-0 z-30 flex items-center justify-between"
        aria-hidden="true"
      >
        {SPIRAL_RINGS.map((r) => (
          <div key={r} className="flex flex-col items-center">
            <div
              className={`h-4 w-2.5 rounded-full border-2 bg-transparent shadow-[0_0_8px_rgba(250,204,21,0.55)] ${ringBorder}`}
            />
            <div className=" -mt-1.5 h-2 w-2 rounded-full bg-[#070709] ring-1 ring-zinc-700" />
          </div>
        ))}
      </div>

      {/* Notepad base container */}
      <button
        type="button"
        onClick={handleToggle}
        className={`relative block h-full w-full cursor-pointer text-left ${minHeight}`}
        aria-expanded={peeled}
      >
        {/* Underneath revealed explanation page */}
        <div
          className={`flex h-full ${minHeight} flex-col justify-between rounded-b-2xl rounded-t-md border bg-[#0E0E13] px-4 pb-4 pt-6 ${
            isGold
              ? 'border-yellow-400/35 shadow-[inset_0_0_24px_rgba(250,204,21,0.08)]'
              : 'border-orange-400/35 shadow-[inset_0_0_24px_rgba(251,146,60,0.08)]'
          }`}
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, transparent 0px, transparent 23px, rgba(250,204,21,0.06) 24px)',
          }}
        >
          <div className="text-[15px] font-medium leading-relaxed text-zinc-100">{explanation}</div>
          <div className={`mt-3 text-[11px] font-bold ${accentText}`}>
            Tap to stick note back ↓
          </div>
        </div>

        {/* Top peel-off sticky note sheet */}
        <motion.div
          initial={false}
          animate={{
            rotateX: peeled ? 112 : 0,
            y: peeled ? -6 : 0,
            opacity: peeled ? 0.08 : 1,
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          style={{
            transformOrigin: 'top center',
            backfaceVisibility: 'hidden',
          }}
          className={`absolute inset-0 z-20 flex flex-col justify-between rounded-b-2xl rounded-t-md border px-4 pb-4 pt-6 ${
            isGold
              ? 'border-yellow-400/70 bg-gradient-to-br from-[#19170D] via-[#121216] to-[#0D0D11] shadow-[0_12px_28px_-8px_rgba(0,0,0,0.9),0_0_24px_-6px_rgba(250,204,21,0.45)]'
              : 'border-orange-400/70 bg-gradient-to-br from-[#1C140E] via-[#121216] to-[#0D0D11] shadow-[0_12px_28px_-8px_rgba(0,0,0,0.9),0_0_24px_-6px_rgba(251,146,60,0.4)]'
          }`}
        >
          {/* Glowing top adhesive highlight */}
          <div
            className={`absolute inset-x-0 top-0 h-1.5 rounded-t-md ${
              isGold
                ? 'bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-600 shadow-[0_0_12px_#FACC15]'
                : 'bg-gradient-to-r from-orange-600 via-orange-300 to-orange-600 shadow-[0_0_12px_#FB923C]'
            }`}
          />

          <div>
            <div className={`text-xs font-bold ${accentText}`}>{kicker}</div>
            <div className="mt-1.5 font-display text-xl font-bold leading-snug text-white">
              {title}
            </div>
            {subtitle && <p className="mt-1.5 text-sm text-zinc-300">{subtitle}</p>}
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-[11px] font-semibold text-zinc-400">Peel corner ↗</span>
            {/* Peeled corner visual triangle */}
            <span
              className={`h-4 w-4 rounded-tl-[4px] ${
                isGold
                  ? 'bg-gradient-to-br from-yellow-300/70 via-yellow-500/30 to-transparent'
                  : 'bg-gradient-to-br from-orange-300/70 via-orange-500/30 to-transparent'
              }`}
              aria-hidden="true"
            />
          </div>
        </motion.div>
      </button>
    </div>
  );
}

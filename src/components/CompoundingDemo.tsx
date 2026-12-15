import { useState } from 'react';
import { motion } from 'motion/react';

const STAGES = [
  {
    label: 'Year 10',
    desc: 'Your savings plant the seed. Growth starts small—mostly just the cash you put in.',
    ownPct: 78,
    growthPct: 22,
    tag: 'Small Spark',
  },
  {
    label: 'Year 20',
    desc: 'Now your past growth starts earning its OWN growth. The snowball picks up speed.',
    ownPct: 58,
    growthPct: 42,
    tag: 'Picking Up Speed',
  },
  {
    label: 'Year 30',
    desc: 'Growth catches up to what you put in yourself. Money is officially making money.',
    ownPct: 44,
    growthPct: 56,
    tag: 'Snowball Mode',
  },
  {
    label: 'Year 40',
    desc: 'BOOM! Over two-thirds of the pile is pure compounding—growth stacked on top of old growth.',
    ownPct: 32,
    growthPct: 68,
    tag: 'Micah’s Secret Weapon',
  },
];

export function CompoundingDemo() {
  const [step, setStep] = useState(0);
  const current = STAGES[step];

  return (
    <div className="space-y-4">
      <p className="text-sm leading-relaxed text-zinc-200">
        <strong className="text-yellow-400">Compounding</strong> means your profits earn{' '}
        <em>their own</em> profits. Instead of growing in a flat line, it snowballs faster every
        decade.
      </p>

      {/* Interactive decade selector */}
      <div className="grid grid-cols-4 gap-2">
        {STAGES.map((st, i) => (
          <button
            key={st.label}
            type="button"
            onClick={() => setStep(i)}
            className={`cursor-pointer rounded-xl border px-2 py-2 text-xs font-bold transition-all ${
              i === step
                ? 'border-yellow-400 bg-yellow-400 text-black gold-glow'
                : 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-yellow-400/60'
            }`}
          >
            {st.label}
          </button>
        ))}
      </div>

      {/* Live visual snowball bar */}
      <div className="rounded-2xl border border-yellow-400/30 bg-black/60 p-4">
        <div className="mb-2 flex items-center justify-between text-xs font-bold">
          <span className="text-yellow-400">{current.tag}</span>
          <span className="font-mono text-zinc-400 tabular-nums">
            {current.growthPct}% free growth
          </span>
        </div>

        <div className="flex h-6 w-full overflow-hidden rounded-full bg-zinc-800">
          <motion.div
            animate={{ width: `${current.ownPct}%` }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            className="bg-zinc-500"
          />
          <motion.div
            animate={{ width: `${current.growthPct}%` }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            className="bg-yellow-400 shadow-[0_0_16px_rgba(250,204,21,0.8)]"
          />
        </div>

        <div className="mt-2 flex justify-between text-[11px] font-medium text-zinc-400">
          <span>Your own cash</span>
          <span className="text-yellow-300">Compounding growth</span>
        </div>

        <p className="mt-3 text-sm text-zinc-200">{current.desc}</p>
      </div>

      <div className="flex justify-between">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold text-zinc-400 hover:text-white disabled:opacity-30"
        >
          ← Earlier
        </button>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % STAGES.length)}
          className="cursor-pointer rounded-lg bg-zinc-800 px-3.5 py-1.5 text-xs font-bold text-yellow-300 hover:bg-zinc-700"
        >
          {step < STAGES.length - 1 ? 'Jump +10 Years →' : 'Replay from Year 10'}
        </button>
      </div>
    </div>
  );
}

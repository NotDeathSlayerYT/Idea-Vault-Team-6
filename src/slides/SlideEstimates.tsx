import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PopupData } from '../components/PopupModal';
import { PeelStickyNote } from '../components/PeelStickyNote';

interface SlideEstimatesProps {
  onNext: () => void;
  onOpenPopup: (popup: PopupData) => void;
}

const CARDS = [
  {
    id: 'bumps',
    num: '01',
    title: 'Life has bumps',
    short: 'Returns go up AND down.',
    real: 'Good years jump high, bad years drop hard—it’s never a flat 5% line every year.',
  },
  {
    id: 'prices',
    num: '02',
    title: 'Prices climb',
    short: 'Inflation shrinks what $1 buys.',
    real: 'Coffee, rent, and everything else slowly get pricier over 40 years.',
  },
  {
    id: 'fees',
    num: '03',
    title: 'Taxes & fees',
    short: 'You don’t keep 100% of gains.',
    real: 'Small yearly account fees and taxes quietly take a slice along the way.',
  },
  {
    id: 'jobs',
    num: '04',
    title: 'Paychecks change',
    short: 'Income rarely stays identical.',
    real: 'Raises help you save more—surprise bills sometimes pause you.',
  },
  {
    id: 'panic',
    num: '05',
    title: 'Emotions happen',
    short: 'Panic selling ruins plans.',
    real: 'Watching your account drop is scary—staying calm is the hardest part.',
  },
  {
    id: 'plans',
    num: '06',
    title: 'Goals shift',
    short: 'Age 65 isn’t set in stone.',
    real: 'You might retire earlier, later, or need cash for a big life moment.',
  },
];

export function SlideEstimates({ onNext }: SlideEstimatesProps) {
  const [peeledIds, setPeeledIds] = useState<string[]>([]);

  const handleToggle = (id: string, isPeeled: boolean) => {
    setPeeledIds((prev) => {
      if (isPeeled && !prev.includes(id)) return [...prev, id];
      if (!isPeeled) return prev.filter((item) => item !== id);
      return prev;
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <motion.p
            layoutId="slide-kicker"
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            className="text-sm font-semibold text-yellow-400"
          >
            Slide 6 · Estimates ≠ Guarantees
          </motion.p>
          <motion.h2
            layoutId="slide-heading"
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
          >
            Why These Numbers Aren’t Promises
          </motion.h2>
        </div>
        <span className="font-mono text-sm font-bold text-yellow-400 tabular-nums">
          {peeledIds.length} / {CARDS.length} peeled
        </span>
      </div>

      <p className="text-base text-zinc-400">
        Tap any spiral sticky note to <strong className="text-yellow-300">peel it back</strong> and read what really happens.
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((card) => (
          <PeelStickyNote
            key={card.id}
            kicker={`Note ${card.num} · Tap to peel`}
            title={card.title}
            subtitle={card.short}
            explanation={card.real}
            accent="gold"
            onToggle={(isPeeled) => handleToggle(card.id, isPeeled)}
          />
        ))}
      </div>

      <div className="flex justify-end border-t border-zinc-800 pt-5">
        <motion.button
          layoutId="cta-next"
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          type="button"
          onClick={onNext}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-yellow-400 px-6 py-3 text-sm font-bold text-black transition-all hover:bg-yellow-300 gold-glow whitespace-nowrap"
        >
          Next: Strategy Debate
          <ArrowRight className="h-4 w-4" />
        </motion.button>
      </div>
    </div>
  );
}

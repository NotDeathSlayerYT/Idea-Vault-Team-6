import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, RotateCw } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { CharacterPortrait } from '../components/CharacterPortrait';
import { PopupData } from '../components/PopupModal';
import { CompoundingDemo } from '../components/CompoundingDemo';

interface SlideDebateProps {
  onNext: () => void;
  onOpenPopup: (popup: PopupData) => void;
}

interface FlashcardItem {
  id: string;
  tag: string;
  front: string;
  back: string;
  counterTitle: string;
  counterBody: string;
}

const MICAH_CARDS: FlashcardItem[] = [
  {
    id: 'm1',
    tag: 'Argument 1',
    front: '“I pay way less every month.”',
    back: 'Starting at 25 means I only put aside ~$655/month. I still get to enjoy my paycheck while the snowball quietly grows.',
    counterTitle: 'Liam’s comeback',
    counterBody: '“Fair—but at 25, my rent and student bills felt tight! Not everyone can spare $655/mo right out of school.”',
  },
  {
    id: 'm2',
    tag: 'Argument 2',
    front: '“My growth does the heavy lifting.”',
    back: 'After 40 years, more than two-thirds of my million is free growth—not money I had to wake up and work for.',
    counterTitle: 'Liam’s comeback',
    counterBody: '“True, time is magic—as long as markets don’t crash right before your finish line!”',
  },
  {
    id: 'm3',
    tag: 'Argument 3',
    front: '“I built the habit early.”',
    back: 'Saving became automatic in my 20s. Even if life gets busy later, my early cash already has a huge head start.',
    counterTitle: 'Liam’s comeback',
    counterBody: '“Respect. Habits beat motivation—starting early removes the stress of playing catch-up later.”',
  },
];

const LIAM_CARDS: FlashcardItem[] = [
  {
    id: 'l1',
    tag: 'Argument 1',
    front: '“I waited until I earned more.”',
    back: 'In my 30s my salary jumped. Putting away ~$1,200/month feels way more realistic now than stretching a tiny entry-level paycheck.',
    counterTitle: 'Micah’s comeback',
    counterBody: '“Even small early cash grows HUGE over 10 extra years. Waiting forces you to put in way more total dollars.”',
  },
  {
    id: 'l2',
    tag: 'Argument 2',
    front: '“I lived life in my 20s.”',
    back: 'I traveled, paid off debt, and invested in my career first. Those experiences helped me land a better job at 35.',
    counterTitle: 'Micah’s comeback',
    counterBody: '“Enjoying your 20s matters—it’s all about balance. Starting with even $150/mo beats waiting until $0.”',
  },
  {
    id: 'l3',
    tag: 'Argument 3',
    front: '“30 years is still a long runway.”',
    back: 'Starting at 35 isn’t game over! I can still hit $1,000,000 by 65—it just takes focus and bigger deposits.',
    counterTitle: 'Micah’s comeback',
    counterBody: '“100% agree. Starting at 35 still beats starting at 45—it just costs a lot more out of pocket.”',
  },
];

function DebateFlashcard({
  card,
  accent,
  flipped,
  onToggle,
  onCounter,
}: {
  card: FlashcardItem;
  accent: 'maya' | 'jordan';
  flipped: boolean;
  onToggle: () => void;
  onCounter: () => void;
}) {
  const isGold = accent === 'maya';
  return (
    <div
      className="h-[158px] w-full cursor-pointer"
      style={{ perspective: 900 }}
      onClick={onToggle}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onToggle()}
      aria-label={`${card.front} flashcard`}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative h-full w-full"
      >
        {/* Front */}
        <div
          style={{ backfaceVisibility: 'hidden' }}
          className={`absolute inset-0 flex flex-col justify-between rounded-2xl border p-4 transition-colors ${
            isGold
              ? 'border-yellow-400/40 bg-zinc-900/90 hover:border-yellow-400'
              : 'border-orange-400/40 bg-zinc-900/90 hover:border-orange-400'
          }`}
        >
          <div
            className={`font-mono text-[11px] font-bold ${
              isGold ? 'text-yellow-400' : 'text-orange-400'
            }`}
          >
            {card.tag} · Tap to flip
          </div>
          <p className="font-display text-lg font-bold leading-snug text-white">
            {card.front}
          </p>
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-zinc-400">
            <RotateCw className="h-3 w-3" />
            Explain argument
          </div>
        </div>

        {/* Back */}
        <div
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          className={`absolute inset-0 flex flex-col justify-between rounded-2xl border p-4 ${
            isGold
              ? 'border-yellow-400 bg-yellow-400/15'
              : 'border-orange-400 bg-orange-400/15'
          }`}
        >
          <p className="text-[14.5px] leading-relaxed text-zinc-100">{card.back}</p>
          <div className="flex items-center justify-between pt-2">
            <span className="text-[11px] font-semibold text-zinc-300">Tap to flip back</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onCounter();
              }}
              className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-bold text-black transition-transform hover:scale-105 ${
                isGold ? 'bg-orange-400' : 'bg-yellow-400'
              }`}
            >
              Hear comeback
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function SlideDebate({ onNext, onOpenPopup }: SlideDebateProps) {
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) =>
    setFlippedMap((prev) => ({ ...prev, [id]: !prev[id] }));

  const allIds = [...MICAH_CARDS, ...LIAM_CARDS].map((c) => c.id);
  const allFlipped = allIds.every((id) => flippedMap[id]);

  const toggleAll = () => {
    const nextVal = !allFlipped;
    const updated: Record<string, boolean> = {};
    allIds.forEach((id) => {
      updated[id] = nextVal;
    });
    setFlippedMap(updated);
  };

  const openCounter = (card: FlashcardItem, otherAccent: 'maya' | 'jordan') =>
    onOpenPopup({
      kicker: 'Debate Rebuttal',
      title: card.counterTitle,
      accent: otherAccent,
      body: <p className="text-base text-zinc-200">{card.counterBody}</p>,
    });

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <motion.p
            layoutId="slide-kicker"
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            className="text-sm font-semibold text-yellow-400"
          >
            Slide 7 · Defend Your Strategy
          </motion.p>
          <motion.h2
            layoutId="slide-heading"
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Micah <span className="text-zinc-500 font-normal">vs.</span> Liam: The Flashcard Debate
          </motion.h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              onOpenPopup({
                kicker: 'The Big Advantage',
                title: 'Key Factor: Compounding',
                accent: 'maya',
                body: <CompoundingDemo />,
              })
            }
            className="cursor-pointer rounded-xl border border-yellow-400 bg-yellow-400/15 px-4 py-2 text-xs font-bold text-yellow-300 transition-all hover:bg-yellow-400 hover:text-black whitespace-nowrap"
          >
            Key Factor: Compounding
          </button>
          <button
            type="button"
            onClick={toggleAll}
            className="cursor-pointer rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-bold text-zinc-200 transition-all hover:border-yellow-400/60 hover:text-white whitespace-nowrap"
          >
            {allFlipped ? 'Reset All Cards' : 'Flip All Flashcards'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Micah Column */}
        <motion.div
          layoutId="morph-micah-panel"
          transition={{ type: 'spring', stiffness: 240, damping: 28 }}
          className="gold-card flex flex-col gap-4 rounded-3xl p-5"
        >
          <div className="flex items-center gap-4">
            <CharacterPortrait
              src={ASSETS.maya}
              alt="Micah defending his early-start strategy"
              name="Micah"
              accent="maya"
              className="h-20 w-16 shrink-0"
            />
            <div>
              <div className="text-xs font-bold text-yellow-400">Team Time · Age 25</div>
              <h3 className="font-display text-2xl font-bold text-white">Micah’s Defense</h3>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {MICAH_CARDS.map((card) => (
              <DebateFlashcard
                key={card.id}
                card={card}
                accent="maya"
                flipped={!!flippedMap[card.id]}
                onToggle={() => toggleCard(card.id)}
                onCounter={() => openCounter(card, 'jordan')}
              />
            ))}
          </div>
        </motion.div>

        {/* Liam Column */}
        <motion.div
          layoutId="morph-liam-panel"
          transition={{ type: 'spring', stiffness: 240, damping: 28 }}
          className="amber-card flex flex-col gap-4 rounded-3xl p-5"
        >
          <div className="flex items-center gap-4">
            <CharacterPortrait
              src={ASSETS.jordan}
              alt="Liam defending his late-start strategy"
              name="Liam"
              accent="jordan"
              className="h-20 w-16 shrink-0"
            />
            <div>
              <div className="text-xs font-bold text-orange-400">Team Money · Age 35</div>
              <h3 className="font-display text-2xl font-bold text-white">Liam’s Defense</h3>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {LIAM_CARDS.map((card) => (
              <DebateFlashcard
                key={card.id}
                card={card}
                accent="jordan"
                flipped={!!flippedMap[card.id]}
                onToggle={() => toggleCard(card.id)}
                onCounter={() => openCounter(card, 'maya')}
              />
            ))}
          </div>
        </motion.div>
      </div>

      <div className="flex justify-end">
        <motion.button
          layoutId="cta-next"
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          type="button"
          onClick={onNext}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-yellow-400 px-6 py-2.5 text-sm font-bold text-black transition-all hover:bg-yellow-300 gold-glow whitespace-nowrap"
        >
          Next: Announce the Winner
          <ArrowRight className="h-4 w-4" />
        </motion.button>
      </div>
    </div>
  );
}

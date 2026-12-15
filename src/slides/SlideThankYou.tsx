import { useState } from 'react';
import { motion } from 'motion/react';
import { HelpCircle, RotateCcw } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { CharacterPortrait } from '../components/CharacterPortrait';
import { PopupData } from '../components/PopupModal';

interface SlideThankYouProps {
  onRestart: () => void;
  onOpenPopup: (popup: PopupData) => void;
}

const QUIZ = [
  {
    q: 'Who put in WAY less money from their own paycheck?',
    options: ['Micah (started at 25)', 'Liam (started at 35)', 'They paid the same'],
    correct: 0,
    reply: 'Yes! Micah’s 10-year head start saved huge cash every single month.',
  },
  {
    q: 'True or False: A 5% return is guaranteed every year.',
    options: ['True — locked in forever', 'False — markets wobble & prices rise'],
    correct: 1,
    reply: 'Spot on! All future numbers are just estimates, never guarantees.',
  },
  {
    q: 'What is the biggest lesson of Money vs. Time?',
    options: [
      'Wait until you’re rich to start',
      'Starting early lets time do the heavy lifting',
    ],
    correct: 1,
    reply: 'Nailed it! Starting earlier bends the whole snowball in your favor.',
  },
];

function FunQuiz() {
  const [idx, setIdx] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  if (idx >= QUIZ.length) {
    return (
      <div className="space-y-4 text-center">
        <div className="font-mono text-5xl font-bold text-yellow-400 gold-text-glow">
          {score} / {QUIZ.length}
        </div>
        <p className="text-base text-zinc-200">
          {score === QUIZ.length
            ? 'Perfect score! You crushed it!'
            : 'Awesome try! Thanks for playing!'}
        </p>
        <button
          type="button"
          onClick={() => {
            setIdx(0);
            setPick(null);
            setScore(0);
          }}
          className="cursor-pointer rounded-xl bg-zinc-800 px-5 py-2.5 text-sm font-bold text-yellow-300 hover:bg-zinc-700"
        >
          Play Again
        </button>
      </div>
    );
  }

  const cur = QUIZ[idx];
  return (
    <div className="space-y-4">
      <div className="text-xs font-bold text-yellow-400">
        Question {idx + 1} of {QUIZ.length}
      </div>
      <p className="font-display text-xl font-bold text-white">{cur.q}</p>
      <div className="space-y-2.5">
        {cur.options.map((opt, i) => {
          const isRight = i === cur.correct;
          const isPicked = i === pick;
          let cls = 'border-zinc-700 bg-zinc-900 text-zinc-100 hover:border-yellow-400/60';
          if (pick !== null) {
            if (isRight) cls = 'border-yellow-400 bg-yellow-400/20 text-yellow-200 font-bold';
            else if (isPicked) cls = 'border-orange-400 bg-orange-400/20 text-orange-200';
            else cls = 'border-zinc-800 bg-zinc-900/40 text-zinc-500';
          }
          return (
            <button
              key={opt}
              type="button"
              disabled={pick !== null}
              onClick={() => {
                setPick(i);
                if (isRight) setScore((s) => s + 1);
              }}
              className={`w-full cursor-pointer rounded-xl border px-4 py-3 text-left text-sm transition-all ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {pick !== null && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3 rounded-xl bg-zinc-900 p-4 text-sm text-zinc-200"
        >
          <p>{cur.reply}</p>
          <button
            type="button"
            onClick={() => {
              setIdx((v) => v + 1);
              setPick(null);
            }}
            className="cursor-pointer rounded-lg bg-yellow-400 px-4 py-2 text-xs font-bold text-black hover:bg-yellow-300"
          >
            {idx + 1 === QUIZ.length ? 'See Score!' : 'Next Question →'}
          </button>
        </motion.div>
      )}
    </div>
  );
}

export function SlideThankYou({ onRestart, onOpenPopup }: SlideThankYouProps) {
  return (
    <div className="flex min-h-[520px] flex-col items-center justify-center text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="flex items-end justify-center gap-5 sm:gap-10"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-36 sm:w-44"
        >
          <CharacterPortrait
            src={ASSETS.maya}
            alt="Micah"
            name="Micah"
            accent="maya"
            className="aspect-[3/4] w-full"
          />
        </motion.div>
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3.8, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-36 sm:w-44"
        >
          <CharacterPortrait
            src={ASSETS.jordan}
            alt="Liam"
            name="Liam"
            accent="jordan"
            className="aspect-[3/4] w-full"
          />
        </motion.div>
      </motion.div>

      <motion.h2
        layoutId="slide-heading"
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        className="mt-7 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl"
      >
        <span className="text-yellow-400 gold-text-glow">Thank You!</span>
      </motion.h2>

      <p className="mt-3 max-w-lg text-base text-zinc-300 sm:text-lg">
        Time beats waiting. Start early, stay steady, and remember—future returns are never
        guaranteed.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <motion.button
          layoutId="cta-next"
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          type="button"
          onClick={() =>
            onOpenPopup({
              kicker: 'Class Challenge',
              title: 'Quick 3-Question Quiz',
              accent: 'maya',
              body: <FunQuiz />,
            })
          }
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-yellow-400 px-7 py-3.5 text-sm font-bold text-black transition-all hover:bg-yellow-300 gold-glow-lg whitespace-nowrap"
        >
          <HelpCircle className="h-4 w-4" />
          Test the Class!
        </motion.button>

        <button
          type="button"
          onClick={onRestart}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-6 py-3.5 text-sm font-bold text-zinc-200 transition-all hover:border-yellow-400/60 hover:text-white whitespace-nowrap"
        >
          <RotateCcw className="h-4 w-4" />
          Replay
        </button>
      </div>
    </div>
  );
}

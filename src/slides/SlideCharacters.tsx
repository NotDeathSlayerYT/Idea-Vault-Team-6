import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { CharacterPortrait } from '../components/CharacterPortrait';
import { PopupData } from '../components/PopupModal';

interface SlideCharactersProps {
  onNext: () => void;
  onJumpToSlide: (slideIndex: number) => void;
  onOpenPopup: (popup: PopupData) => void;
}

function CharacterHabitPopup({
  who,
  color,
  factA,
  factB,
}: {
  who: string;
  color: 'gold' | 'orange';
  factA: string;
  factB: string;
}) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="space-y-4">
      <p className="text-base text-zinc-200">{flipped ? factB : factA}</p>
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        className={`cursor-pointer rounded-xl px-4 py-2.5 text-sm font-bold text-black transition-all active:scale-95 ${
          color === 'gold'
            ? 'bg-yellow-400 hover:bg-yellow-300'
            : 'bg-orange-400 hover:bg-orange-300'
        }`}
      >
        {flipped ? `Show ${who}’s starting plan` : `Tap for ${who}’s secret twist!`}
      </button>
    </div>
  );
}

export function SlideCharacters({
  onNext,
  onJumpToSlide,
  onOpenPopup,
}: SlideCharactersProps) {
  const openMicah = () =>
    onOpenPopup({
      kicker: 'Player 1 · Early Starter',
      title: 'Micah — Starts at Age 25',
      accent: 'maya',
      body: (
        <CharacterHabitPopup
          who="Micah"
          color="gold"
          factA="Micah doesn’t wait to be rich. Putting aside around $655/month right at 25 lets time do the heavy lifting for 40 straight years."
          factB="Plot twist: by age 65, most of Micah’s million dollars is FREE growth—not cash earned at a job!"
        />
      ),
    });

  const openLiam = () =>
    onOpenPopup({
      kicker: 'Player 2 · Late Starter',
      title: 'Liam — Starts at Age 35',
      accent: 'jordan',
      body: (
        <CharacterHabitPopup
          who="Liam"
          color="orange"
          factA="Liam waited 10 years to get started. At 35 he earns more, so he jumps in with around $1,200/month—almost DOUBLE Micah’s payment!"
          factB="Plot twist: even though Liam works way harder every month, missing ages 25–35 leaves him paying way more out of his own pocket."
        />
      ),
    });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <motion.p
            layoutId="slide-kicker"
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            className="text-sm font-semibold text-yellow-400"
          >
            Slide 2 · Meet the Contenders
          </motion.p>
          <motion.h2
            layoutId="slide-heading"
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
          >
            Same Goal: <span className="text-yellow-400 gold-text-glow">$1M by 65</span>
          </motion.h2>
        </div>
        <button
          type="button"
          onClick={() =>
            onOpenPopup({
              kicker: 'The Rules',
              title: 'How do we make it fair?',
              accent: 'slate',
              body: (
                <div className="space-y-3 text-base text-zinc-200">
                  <p>Both start with <strong className="text-yellow-400">$0</strong>.</p>
                  <p>Both aim for <strong className="text-yellow-400">$1,000,000 at age 65</strong>.</p>
                  <p>Both get the same <strong className="text-yellow-400">5% estimate</strong>.</p>
                  <p className="text-sm text-zinc-400">The ONLY difference? Micah starts 10 years sooner.</p>
                </div>
              ),
            })
          }
          className="cursor-pointer text-sm font-bold text-yellow-300 underline decoration-yellow-400/50 underline-offset-4 hover:text-yellow-200"
        >
          Tap for the rules
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Micah Card */}
        <motion.div
          layoutId="morph-micah-panel"
          transition={{ type: 'spring', stiffness: 240, damping: 28 }}
          onClick={openMicah}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && openMicah()}
          className="sticky-note group flex cursor-pointer flex-col items-center gap-6 p-6 hover:scale-[1.015] sm:flex-row"
        >
          <div className="w-40 shrink-0 sm:w-44">
            <CharacterPortrait
              src={ASSETS.maya}
              alt="Micah starting at age 25"
              name="Micah"
              accent="maya"
              className="aspect-[3/4] w-full transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <p className="text-xs font-bold text-yellow-400">Starts at Age 25</p>
            <h3 className="mt-1 font-display text-4xl font-bold text-white">Micah</h3>
            <p className="mt-2 text-sm text-zinc-300">
              Early starter. Smaller monthly habit, giant <strong className="text-yellow-300">40-year runway</strong>.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3 sm:justify-start">
              <span className="rounded-lg bg-yellow-400 px-3 py-1.5 text-xs font-bold text-black">
                Tap to reveal twist
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onJumpToSlide(2);
                }}
                className="cursor-pointer py-1.5 text-xs font-semibold text-zinc-300 hover:text-yellow-300"
              >
                Micah’s journey →
              </button>
            </div>
          </div>
        </motion.div>

        {/* Liam Card */}
        <motion.div
          layoutId="morph-liam-panel"
          transition={{ type: 'spring', stiffness: 240, damping: 28 }}
          onClick={openLiam}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && openLiam()}
          className="sticky-note group flex cursor-pointer flex-col items-center gap-6 p-6 hover:scale-[1.015] sm:flex-row"
        >
          <div className="w-40 shrink-0 sm:w-44">
            <CharacterPortrait
              src={ASSETS.jordan}
              alt="Liam starting at age 35"
              name="Liam"
              accent="jordan"
              className="aspect-[3/4] w-full transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <p className="text-xs font-bold text-orange-400">Starts at Age 35</p>
            <h3 className="mt-1 font-display text-4xl font-bold text-white">Liam</h3>
            <p className="mt-2 text-sm text-zinc-300">
              Late starter. Pays way more monthly with a shorter <strong className="text-orange-300">30-year runway</strong>.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3 sm:justify-start">
              <span className="rounded-lg bg-orange-400 px-3 py-1.5 text-xs font-bold text-black">
                Tap to reveal twist
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onJumpToSlide(3);
                }}
                className="cursor-pointer py-1.5 text-xs font-semibold text-zinc-300 hover:text-orange-300"
              >
                Liam’s journey →
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="flex justify-end">
        <motion.button
          layoutId="cta-next"
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          type="button"
          onClick={onNext}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-yellow-400 px-6 py-3 text-sm font-bold text-black transition-all hover:bg-yellow-300 gold-glow whitespace-nowrap"
        >
          Follow Micah’s Journey
          <ArrowRight className="h-4 w-4" />
        </motion.button>
      </div>
    </div>
  );
}

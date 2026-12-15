import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Trophy } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { CharacterPortrait } from '../components/CharacterPortrait';
import { PopupData } from '../components/PopupModal';

interface SlideWinnerProps {
  onNext: () => void;
  onOpenPopup: (popup: PopupData) => void;
}

export function SlideWinner({ onNext, onOpenPopup }: SlideWinnerProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <motion.p
          layoutId="slide-kicker"
          transition={{ type: 'spring', stiffness: 280, damping: 30 }}
          className="text-sm font-semibold text-yellow-400"
        >
          Slide 8 · The Verdict
        </motion.p>
        <motion.h2
          layoutId="slide-heading"
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          className="mt-1 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl"
        >
          Who Won <span className="text-yellow-400 gold-text-glow">Money vs. Time?</span>
        </motion.h2>
      </div>

      <AnimatePresence mode="wait">
        {!revealed ? (
          <motion.div
            key="veil"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex min-h-[380px] flex-col items-center justify-center rounded-3xl border border-zinc-800 bg-[#111116] p-8 text-center"
          >
            <div className="flex items-center justify-center gap-6 sm:gap-14">
              <div className="w-32 sm:w-40">
                <CharacterPortrait
                  src={ASSETS.maya}
                  alt="Micah"
                  name="Micah"
                  accent="maya"
                  className="aspect-[3/4] w-full"
                />
                <div className="mt-2.5 font-display text-xl font-bold text-yellow-400">Micah</div>
                <div className="text-xs text-zinc-400">Age 25</div>
              </div>

              <span className="font-display text-3xl font-bold text-zinc-600">VS</span>

              <div className="w-32 sm:w-40">
                <CharacterPortrait
                  src={ASSETS.jordan}
                  alt="Liam"
                  name="Liam"
                  accent="jordan"
                  className="aspect-[3/4] w-full"
                />
                <div className="mt-2.5 font-display text-xl font-bold text-orange-400">Liam</div>
                <div className="text-xs text-zinc-400">Age 35</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-yellow-400 px-10 py-4 text-base font-bold text-black transition-all hover:scale-105 hover:bg-yellow-300 active:scale-95 gold-glow-lg"
            >
              <Trophy className="h-5 w-5" />
              Drumroll… Reveal the Winner!
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="winner"
            initial={{ opacity: 0, scale: 0.82, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="gold-card relative grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl p-8 gold-glow-lg md:grid-cols-12"
          >
            {/* Gold celebration confetti & money burst */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              {Array.from({ length: 20 }).map((_, i) => {
                const angle = (i / 20) * Math.PI * 2;
                const dist = 125 + (i % 3) * 80;
                const dx = Math.cos(angle) * dist;
                const dy = Math.sin(angle) * dist;
                const isSymbol = i % 2 === 0;
                return (
                  <motion.span
                    key={i}
                    initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
                    animate={{ x: dx, y: dy, scale: [0, 1.35, 0.85], opacity: [1, 1, 0], rotate: 220 }}
                    transition={{ duration: 1.4, delay: 0.04 + (i % 5) * 0.03, ease: 'easeOut' }}
                    className={`absolute left-1/2 top-1/2 font-mono font-bold ${
                      isSymbol
                        ? 'text-base text-yellow-300 drop-shadow-[0_0_10px_#FACC15]'
                        : i % 3 === 0
                          ? 'h-2.5 w-2.5 rounded-sm bg-yellow-300 shadow-[0_0_12px_#FACC15]'
                          : 'h-2.5 w-4 rounded-[2px] border border-yellow-400 bg-yellow-500/40'
                    }`}
                  >
                    {isSymbol ? (i % 4 === 0 ? '$' : '₹') : ''}
                  </motion.span>
                );
              })}
            </div>

            <div className="relative z-10 flex justify-center md:col-span-5">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-52 sm:w-60"
              >
                <CharacterPortrait
                  src={ASSETS.maya}
                  alt="Winner Micah"
                  name="Micah"
                  accent="maya"
                  className="aspect-[3/4] w-full"
                />
              </motion.div>
            </div>

            <div className="relative z-10 text-center md:col-span-7 md:text-left">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-yellow-400">
                <Trophy className="h-4 w-4" />
                WINNER · TIME WINS!
              </div>
              <h3 className="mt-2 font-display text-5xl font-bold text-white sm:text-6xl">
                Micah Wins!
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-zinc-200">
                Both reach <strong className="text-yellow-300">$1,000,000</strong>—but Micah pays
                way less every month and keeps way more of the paycheck.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onOpenPopup({
                      kicker: 'Winner Stat',
                      title: 'Micah paid way less monthly',
                      accent: 'maya',
                      body: (
                        <p className="text-base text-zinc-200">
                          Starting at 25 meant only <strong className="text-yellow-400">~$655/month</strong>. Liam had to pay almost <strong className="text-orange-400">~$1,200/month</strong>!
                        </p>
                      ),
                    })
                  }
                  className="cursor-pointer rounded-2xl border border-yellow-400/40 bg-black/60 p-4 text-left transition-transform hover:scale-[1.03]"
                >
                  <div className="text-xs text-zinc-400">Micah saved</div>
                  <div className="mt-1 font-mono text-2xl font-bold text-yellow-400 tabular-nums">
                    ~$655/mo
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenPopup({
                      kicker: 'Runner-Up Stat',
                      title: 'Liam paid the 10-year tax',
                      accent: 'jordan',
                      body: (
                        <p className="text-base text-zinc-200">
                          Waiting 10 years forced Liam to put in over <strong className="text-orange-400">$180,000 EXTRA</strong> from his own pocket!
                        </p>
                      ),
                    })
                  }
                  className="cursor-pointer rounded-2xl border border-orange-400/40 bg-black/60 p-4 text-left transition-transform hover:scale-[1.03]"
                >
                  <div className="text-xs text-zinc-400">Liam saved</div>
                  <div className="mt-1 font-mono text-2xl font-bold text-orange-400 tabular-nums">
                    ~$1,200/mo
                  </div>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between pt-2">
        {revealed ? (
          <button
            type="button"
            onClick={() => setRevealed(false)}
            className="cursor-pointer text-xs font-semibold text-zinc-400 hover:text-yellow-300"
          >
            Hide reveal
          </button>
        ) : (
          <span className="text-xs text-zinc-500">Tap the glowing button above!</span>
        )}
        <motion.button
          layoutId="cta-next"
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          type="button"
          onClick={onNext}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-yellow-400 px-6 py-2.5 text-sm font-bold text-black transition-all hover:bg-yellow-300 gold-glow whitespace-nowrap"
        >
          Next: Why Micah Won
          <ArrowRight className="h-4 w-4" />
        </motion.button>
      </div>
    </div>
  );
}

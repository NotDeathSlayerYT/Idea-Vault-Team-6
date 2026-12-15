import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { CharacterPortrait } from '../components/CharacterPortrait';
import { PopupData } from '../components/PopupModal';
import { CompoundingDemo } from '../components/CompoundingDemo';
import { PeelStickyNote } from '../components/PeelStickyNote';

interface SlideWhyProps {
  onNext: () => void;
  onOpenPopup: (popup: PopupData) => void;
}

export function SlideWhy({ onNext, onOpenPopup }: SlideWhyProps) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <motion.p
          layoutId="slide-kicker"
          transition={{ type: 'spring', stiffness: 280, damping: 30 }}
          className="text-sm font-semibold text-yellow-400"
        >
          Slide 9 · The Why
        </motion.p>
        <motion.h2
          layoutId="slide-heading"
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          className="mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
        >
          Why Micah Won &amp; Why Liam Lost
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Micah Won */}
        <motion.div
          layoutId="morph-micah-panel"
          transition={{ type: 'spring', stiffness: 240, damping: 28 }}
          className="gold-card rounded-3xl p-6"
        >
          <div className="flex items-center gap-4">
            <CharacterPortrait
              src={ASSETS.maya}
              alt="Micah"
              name="Micah"
              accent="maya"
              className="h-24 w-20 shrink-0"
            />
            <div>
              <p className="text-xs font-bold text-yellow-400">WHY MICAH WON</p>
              <h3 className="font-display text-2xl font-bold text-white">
                The Snowball Effect
              </h3>
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-2 flex justify-between text-xs font-bold">
              <span className="text-zinc-400">Own cash (~32%)</span>
              <span className="text-yellow-400">Free growth (~68%)</span>
            </div>
            <div className="flex h-5 w-full overflow-hidden rounded-full bg-zinc-800">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                style={{ originX: 0 }}
                className="w-[32%] bg-zinc-500"
              />
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                style={{ originX: 0 }}
                className="w-[68%] bg-yellow-400 shadow-[0_0_16px_rgba(250,204,21,0.8)]"
              />
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-zinc-300">
            More than <strong className="text-yellow-300">two-thirds</strong> of Micah’s million
            came from growth on top of growth. The money literally worked harder than the paycheck.
          </p>
        </motion.div>

        {/* Liam Lost */}
        <motion.div
          layoutId="morph-liam-panel"
          transition={{ type: 'spring', stiffness: 240, damping: 28 }}
          className="amber-card rounded-3xl p-6"
        >
          <div className="flex items-center gap-4">
            <CharacterPortrait
              src={ASSETS.jordan}
              alt="Liam"
              name="Liam"
              accent="jordan"
              className="h-24 w-20 shrink-0"
            />
            <div>
              <p className="text-xs font-bold text-orange-400">WHY LIAM LOST</p>
              <h3 className="font-display text-2xl font-bold text-white">
                The 10-Year Delay Cost
              </h3>
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-2 flex justify-between text-xs font-bold">
              <span className="text-zinc-400">Own cash (~50%)</span>
              <span className="text-orange-400">Free growth (~50%)</span>
            </div>
            <div className="flex h-5 w-full overflow-hidden rounded-full bg-zinc-800">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                style={{ originX: 0 }}
                className="w-[50%] bg-zinc-500"
              />
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                style={{ originX: 0 }}
                className="w-[50%] bg-orange-400"
              />
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-zinc-300">
            He still hit $1M, so he’s not broke—but skipping his 20s forced him to pay{' '}
            <strong className="text-orange-300">about half of it himself</strong> out of his own
            paycheck.
          </p>
        </motion.div>
      </div>

      {/* Spiral peel-off takeaway notes */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <PeelStickyNote
          kicker="Key Factor · Peel note"
          title="What is Compounding?"
          subtitle="Micah’s secret weapon"
          explanation={
            <div className="space-y-2">
              <p>Growth earns its own growth—the snowball speeds up every decade!</p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenPopup({
                    kicker: 'Interactive Demo',
                    title: 'Key Factor: Compounding',
                    accent: 'maya',
                    body: <CompoundingDemo />,
                  });
                }}
                className="cursor-pointer font-bold text-yellow-400 underline underline-offset-2"
              >
                Open interactive demo →
              </button>
            </div>
          }
          accent="gold"
          minHeight="min-h-[152px]"
        />
        <PeelStickyNote
          kicker="Takeaway · Peel note"
          title="Start small, start soon"
          subtitle="Don’t wait to be rich"
          explanation="You don’t need huge money in your 20s. Even small habits beat waiting to feel “ready.”"
          accent="gold"
          minHeight="min-h-[152px]"
        />
        <PeelStickyNote
          kicker="Takeaway · Peel note"
          title="Already 35? Still worth it!"
          subtitle="Best time is today"
          explanation="Starting at 35 is way better than starting at 45. The best day after yesterday is today."
          accent="orange"
          minHeight="min-h-[152px]"
        />
      </div>

      <div className="flex justify-end">
        <motion.button
          layoutId="cta-next"
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          type="button"
          onClick={onNext}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-yellow-400 px-6 py-2.5 text-sm font-bold text-black transition-all hover:bg-yellow-300 gold-glow whitespace-nowrap"
        >
          Final Slide: Thank You
          <ArrowRight className="h-4 w-4" />
        </motion.button>
      </div>
    </div>
  );
}

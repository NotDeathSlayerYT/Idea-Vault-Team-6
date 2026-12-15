import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { PopupData } from '../components/PopupModal';

interface SlideStartProps {
  onNext: () => void;
  onOpenPopup: (popup: PopupData) => void;
}

function GuessPoll() {
  const [pick, setPick] = useState<'time' | 'money' | null>(null);
  return (
    <div className="space-y-4">
      <p className="text-sm text-zinc-300">
        Before we start—what do you think wins the race to <strong className="text-yellow-400">$1,000,000</strong>?
      </p>
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setPick('time')}
          className={`cursor-pointer rounded-2xl border p-4 text-left transition-all ${
            pick === 'time'
              ? 'border-yellow-400 bg-yellow-400/15 text-white gold-glow'
              : 'border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-yellow-400/60'
          }`}
        >
          <div className="font-display text-lg font-bold text-yellow-400">Starting Early</div>
          <div className="mt-1 text-xs text-zinc-400">Age 25 · Less cash</div>
        </button>
        <button
          type="button"
          onClick={() => setPick('money')}
          className={`cursor-pointer rounded-2xl border p-4 text-left transition-all ${
            pick === 'money'
              ? 'border-orange-400 bg-orange-400/15 text-white'
              : 'border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-orange-400/60'
          }`}
        >
          <div className="font-display text-lg font-bold text-orange-400">Bigger Cash</div>
          <div className="mt-1 text-xs text-zinc-400">Age 35 · More cash</div>
        </button>
      </div>
      {pick && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-yellow-400/30 bg-yellow-400/10 p-3.5 text-sm text-yellow-100"
        >
          {pick === 'time'
            ? 'Locked in! Let’s see how big Micah’s head start really is.'
            : 'Bold pick! Let’s test if Liam’s extra cash can beat 10 extra years.'}
        </motion.div>
      )}
    </div>
  );
}

export function SlideStart({ onNext, onOpenPopup }: SlideStartProps) {
  return (
    <div className="grid min-h-[520px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-6">
        <motion.p
          layoutId="slide-kicker"
          transition={{ type: 'spring', stiffness: 280, damping: 30 }}
          className="mb-3 text-sm font-semibold text-yellow-400"
        >
          Team 6 · Zia · Aryan · Vishnu
        </motion.p>

        <motion.h1
          layoutId="slide-heading"
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          className="font-display text-5xl font-bold leading-[1.03] tracking-tight text-white sm:text-7xl"
        >
          Money{' '}
          <span className="font-normal text-zinc-500">vs.</span>{' '}
          <span className="text-yellow-400 gold-text-glow">Time</span>
        </motion.h1>

        <p className="mt-5 max-w-lg text-lg leading-relaxed text-zinc-300">
          Two people. One big goal:{' '}
          <strong className="font-bold text-yellow-300">$1,000,000 by age 65</strong>.
          No boring textbook walls—just sliders, click-to-pop reveals, and the real winner.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <motion.button
            layoutId="cta-next"
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            type="button"
            onClick={onNext}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-yellow-400 px-8 py-4 text-sm font-bold text-black transition-all hover:bg-yellow-300 active:scale-95 gold-glow-lg whitespace-nowrap"
          >
            Start Presentation
            <ArrowRight className="h-4 w-4" />
          </motion.button>

          <button
            type="button"
            onClick={() =>
              onOpenPopup({
                kicker: 'Quick Class Vote',
                title: 'Cast your guess!',
                accent: 'maya',
                buttonLabel: 'Let’s find out',
                body: <GuessPoll />,
              })
            }
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-yellow-400/50 bg-zinc-900 px-6 py-4 text-sm font-bold text-yellow-300 transition-all hover:border-yellow-400 hover:bg-yellow-400/10 whitespace-nowrap"
          >
            <Sparkles className="h-4 w-4" />
            Take the Guess Poll
          </button>
        </div>

        {/* Fun clickable preview chips */}
        <div className="mt-10 grid grid-cols-3 gap-3 border-t border-zinc-800 pt-6">
          {[
            {
              num: '$1M',
              label: 'The Goal',
              title: 'Why $1 Million?',
              msg: 'It’s the dream finish line! Both characters start from $0 and race to age 65.',
            },
            {
              num: '10 yrs',
              label: 'The Twist',
              title: 'A 10-Year Head Start',
              msg: 'Micah starts at 25. Liam waits until 35. That single gap changes everything.',
            },
            {
              num: '5%',
              label: 'Reality Check',
              title: 'Keeping It Realistic',
              msg: 'We don’t use crazy fantasy numbers—just a grounded 5% estimate, no guarantees.',
            },
          ].map((item) => (
            <button
              key={item.num}
              type="button"
              onClick={() =>
                onOpenPopup({
                  kicker: 'Tap-to-Reveal',
                  title: item.title,
                  accent: 'maya',
                  body: <p className="text-base text-zinc-200">{item.msg}</p>,
                })
              }
              className="sticky-note cursor-pointer p-3 text-left transition-transform hover:scale-[1.03]"
            >
              <div className="font-mono text-xl font-bold text-yellow-400 tabular-nums">
                {item.num}
              </div>
              <div className="mt-0.5 text-xs text-zinc-400">{item.label} · Tap</div>
            </button>
          ))}
        </div>
      </div>

      {/* Right framed hero artwork */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="flex justify-center lg:col-span-6"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          onClick={() =>
            onOpenPopup({
              kicker: 'Quick Vote',
              title: 'Who are you rooting for?',
              accent: 'maya',
              body: <GuessPoll />,
            })
          }
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onNext()}
          whileHover={{ scale: 1.03, rotate: 0.6 }}
          whileTap={{ scale: 0.98 }}
          className="cursor-pointer overflow-hidden rounded-3xl border-2 border-yellow-400/70 bg-black p-2 gold-glow-lg"
        >
          <img
            src={ASSETS.hero}
            alt="Golden hourglass and gleaming Bitcoin coin on a black background representing time versus money"
            referrerPolicy="no-referrer"
            className="w-full max-w-[520px] rounded-2xl object-cover"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

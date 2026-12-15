import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { CharacterPortrait } from '../components/CharacterPortrait';
import { ControlSlider } from '../components/ControlSlider';
import { GrowthChart } from '../components/GrowthChart';
import { PopupData } from '../components/PopupModal';
import { CompoundingDemo } from '../components/CompoundingDemo';
import {
  BASELINE_RATE,
  MAYA_START_AGE,
  RETIREMENT_AGE,
  TARGET_GOAL,
  buildGrowthSeries,
  calculateMonthlyNeeded,
  formatCompactCurrency,
} from '../utils/finance';

interface SlideMayaJourneyProps {
  onNext: () => void;
  onOpenPopup: (popup: PopupData) => void;
}

const MILESTONE_AGES = [25, 35, 45, 55, 65];

function MilestoneFunCard({
  age,
  balance,
  ownCash,
  freeGrowth,
}: {
  age: number;
  balance: number;
  ownCash: number;
  freeGrowth: number;
}) {
  const [showSplit, setShowSplit] = useState(false);
  const growthShare = balance > 0 ? Math.round((freeGrowth / balance) * 100) : 0;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-5 text-center">
        <div className="text-xs font-semibold text-yellow-300">Micah’s stash at age {age}</div>
        <div className="mt-1 font-mono text-4xl font-bold text-yellow-400 tabular-nums gold-text-glow">
          {formatCompactCurrency(balance)}
        </div>
      </div>

      {!showSplit ? (
        <button
          type="button"
          onClick={() => setShowSplit(true)}
          className="w-full cursor-pointer rounded-xl bg-zinc-800 px-4 py-3 text-sm font-bold text-yellow-300 transition-colors hover:bg-zinc-700"
        >
          Tap to see how much was FREE growth!
        </button>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-3"
        >
          <div className="flex h-5 w-full overflow-hidden rounded-full bg-zinc-800">
            <div className="bg-zinc-500" style={{ width: `${100 - growthShare}%` }} />
            <div
              className="bg-yellow-400 shadow-[0_0_12px_rgba(250,204,21,0.7)]"
              style={{ width: `${growthShare}%` }}
            />
          </div>
          <div className="flex justify-between font-mono text-xs tabular-nums">
            <span className="text-zinc-300">Own cash: {formatCompactCurrency(ownCash)}</span>
            <span className="font-bold text-yellow-400">
              Free growth: {formatCompactCurrency(freeGrowth)}
            </span>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export function SlideMayaJourney({ onNext, onOpenPopup }: SlideMayaJourneyProps) {
  const [activeAge, setActiveAge] = useState(45);

  const monthlyNeeded = useMemo(
    () => calculateMonthlyNeeded(TARGET_GOAL, MAYA_START_AGE, RETIREMENT_AGE, BASELINE_RATE),
    []
  );

  const series = useMemo(
    () => buildGrowthSeries(MAYA_START_AGE, RETIREMENT_AGE, monthlyNeeded, BASELINE_RATE),
    [monthlyNeeded]
  );

  const currentPoint =
    series.find((p) => p.age === activeAge) ?? series[series.length - 1];

  const openMilestone = (age: number) => {
    setActiveAge(age);
    const pt = series.find((p) => p.age === age);
    if (!pt) return;
    onOpenPopup({
      kicker: `Micah · Age ${age}`,
      title:
        age === 25
          ? 'Day One: Tiny Start'
          : age === 65
            ? 'Boom! $1,000,000 Unlocked'
            : `Look at that snowball at ${age}!`,
      accent: 'maya',
      body: (
        <MilestoneFunCard
          age={age}
          balance={pt.balance}
          ownCash={pt.contributed}
          freeGrowth={pt.growth}
        />
      ),
    });
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      <motion.div
        layoutId="morph-micah-panel"
        transition={{ type: 'spring', stiffness: 240, damping: 28 }}
        className="gold-card flex flex-col gap-5 rounded-3xl p-6 lg:col-span-4"
      >
        <div className="flex items-center gap-4">
          <CharacterPortrait
            src={ASSETS.maya}
            alt="Micah"
            name="Micah"
            accent="maya"
            className="h-28 w-24 shrink-0"
          />
          <div>
            <motion.p
              layoutId="slide-kicker"
              transition={{ type: 'spring', stiffness: 280, damping: 30 }}
              className="text-xs font-bold text-yellow-400"
            >
              Slide 3 · Age 25 → 65
            </motion.p>
            <motion.h2
              layoutId="slide-heading"
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="font-display text-3xl font-bold text-white"
            >
              Micah
            </motion.h2>
            <p className="mt-0.5 text-xs text-zinc-400">Slow start, wild finish</p>
          </div>
        </div>

        <div className="rounded-2xl bg-black/50 p-4 text-center">
          <div className="text-xs text-zinc-400">Micah saves about</div>
          <div className="mt-1 font-mono text-4xl font-bold text-yellow-400 tabular-nums gold-text-glow">
            ~$655<span className="text-lg text-zinc-400">/mo</span>
          </div>
        </div>

        <ControlSlider
          label="Slide Micah’s Age"
          value={activeAge}
          displayValue={`Age ${activeAge}`}
          min={25}
          max={65}
          accentColor="#FACC15"
          minLabel="25"
          maxLabel="65"
          onChange={setActiveAge}
        />

        <div className="rounded-xl border border-yellow-400/25 bg-yellow-400/10 p-3.5 text-sm text-zinc-100">
          At age <strong>{activeAge}</strong>, Micah’s balance hits{' '}
          <strong className="font-mono text-yellow-400 tabular-nums">
            {formatCompactCurrency(currentPoint.balance)}
          </strong>
          .
        </div>

        <button
          type="button"
          onClick={() =>
            onOpenPopup({
              kicker: 'Key Factor · Why It Curves Up',
              title: 'What is Compounding?',
              accent: 'maya',
              body: <CompoundingDemo />,
            })
          }
          className="cursor-pointer rounded-xl border border-yellow-400/50 bg-zinc-900 px-4 py-2.5 text-xs font-bold text-yellow-300 transition-all hover:scale-[1.02] hover:bg-yellow-400/15"
        >
          Key Factor: What is Compounding? →
        </button>
      </motion.div>

      <div className="flex flex-col gap-5 rounded-3xl border border-zinc-800 bg-[#111116] p-6 lg:col-span-8">
        <div>
          <h3 className="font-display text-2xl font-bold text-white">
            The curve bends UP like a rocket
          </h3>
          <p className="mt-1 text-sm text-zinc-400">
            Drag the slider or tap any age button to pop up the secret split!
          </p>
        </div>

        <GrowthChart
          primarySeries={series}
          primaryColor="#FACC15"
          primaryLabel="Micah (Started 25)"
          highlightAge={activeAge}
          onAgeSelect={openMilestone}
          height={275}
        />

        <div className="grid grid-cols-5 gap-2 border-t border-zinc-800 pt-4">
          {MILESTONE_AGES.map((age) => {
            const pt = series.find((p) => p.age === age);
            const active = activeAge === age;
            return (
              <button
                key={age}
                type="button"
                onClick={() => openMilestone(age)}
                className={`cursor-pointer rounded-xl border px-2 py-2.5 text-center transition-all hover:scale-105 ${
                  active
                    ? 'border-yellow-400 bg-yellow-400/15 text-yellow-300'
                    : 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-yellow-400/50'
                }`}
              >
                <div className="font-mono text-xs font-bold">Age {age}</div>
                <div className="mt-0.5 font-mono text-[11px] text-zinc-400 tabular-nums">
                  {pt ? formatCompactCurrency(pt.balance) : '$0'}
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex justify-end">
          <motion.button
            layoutId="cta-next"
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            type="button"
            onClick={onNext}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-yellow-400 px-6 py-2.5 text-sm font-bold text-black transition-all hover:bg-yellow-300 gold-glow whitespace-nowrap"
          >
            Next: Liam’s Journey
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}

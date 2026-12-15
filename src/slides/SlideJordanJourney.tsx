import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { CharacterPortrait } from '../components/CharacterPortrait';
import { ControlSlider } from '../components/ControlSlider';
import { GrowthChart } from '../components/GrowthChart';
import { PopupData } from '../components/PopupModal';
import {
  BASELINE_RATE,
  JORDAN_START_AGE,
  MAYA_START_AGE,
  RETIREMENT_AGE,
  TARGET_GOAL,
  buildGrowthSeries,
  calculateMonthlyNeeded,
  formatCompactCurrency,
} from '../utils/finance';

interface SlideJordanJourneyProps {
  onNext: () => void;
  onOpenPopup: (popup: PopupData) => void;
}

const MILESTONE_AGES = [35, 45, 50, 55, 65];

export function SlideJordanJourney({ onNext, onOpenPopup }: SlideJordanJourneyProps) {
  const [activeAge, setActiveAge] = useState(50);
  const [showMicah, setShowMicah] = useState(false);

  const liamMonthly = useMemo(
    () => calculateMonthlyNeeded(TARGET_GOAL, JORDAN_START_AGE, RETIREMENT_AGE, BASELINE_RATE),
    []
  );
  const micahMonthly = useMemo(
    () => calculateMonthlyNeeded(TARGET_GOAL, MAYA_START_AGE, RETIREMENT_AGE, BASELINE_RATE),
    []
  );

  const liamSeries = useMemo(
    () => buildGrowthSeries(JORDAN_START_AGE, RETIREMENT_AGE, liamMonthly, BASELINE_RATE),
    [liamMonthly]
  );

  const micahOverlay = useMemo(
    () =>
      buildGrowthSeries(MAYA_START_AGE, RETIREMENT_AGE, micahMonthly, BASELINE_RATE).filter(
        (p) => p.age >= JORDAN_START_AGE
      ),
    [micahMonthly]
  );

  const currentPoint =
    liamSeries.find((p) => p.age === activeAge) ?? liamSeries[liamSeries.length - 1];

  const openMilestone = (age: number) => {
    setActiveAge(age);
    const pt = liamSeries.find((p) => p.age === age);
    if (!pt) return;
    onOpenPopup({
      kicker: `Liam · Age ${age}`,
      title: age === 65 ? 'He made it—the hard way' : `Catch-up mode at age ${age}`,
      accent: 'jordan',
      body: (
        <div className="space-y-4">
          <div className="rounded-2xl border border-orange-400/30 bg-orange-400/10 p-5 text-center">
            <div className="text-xs font-semibold text-orange-300">Liam’s balance</div>
            <div className="mt-1 font-mono text-4xl font-bold text-orange-400 tabular-nums">
              {formatCompactCurrency(pt.balance)}
            </div>
          </div>
          <p className="text-base text-zinc-200">
            Because he skipped his 20s, he’s dropping nearly <strong className="text-orange-400">double</strong> Micah’s cash every single month just to keep up.
          </p>
        </div>
      ),
    });
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      <motion.div
        layoutId="morph-liam-panel"
        transition={{ type: 'spring', stiffness: 240, damping: 28 }}
        className="amber-card flex flex-col gap-5 rounded-3xl p-6 lg:col-span-4"
      >
        <div className="flex items-center gap-4">
          <CharacterPortrait
            src={ASSETS.jordan}
            alt="Liam"
            name="Liam"
            accent="jordan"
            className="h-28 w-24 shrink-0"
          />
          <div>
            <motion.p
              layoutId="slide-kicker"
              transition={{ type: 'spring', stiffness: 280, damping: 30 }}
              className="text-xs font-bold text-orange-400"
            >
              Slide 4 · Age 35 → 65
            </motion.p>
            <motion.h2
              layoutId="slide-heading"
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="font-display text-3xl font-bold text-white"
            >
              Liam
            </motion.h2>
            <p className="mt-0.5 text-xs text-zinc-400">Sprinting to catch up</p>
          </div>
        </div>

        <div className="rounded-2xl bg-black/50 p-4 text-center">
          <div className="text-xs text-zinc-400">He has to save about</div>
          <div className="mt-1 font-mono text-4xl font-bold text-orange-400 tabular-nums">
            ~$1,200<span className="text-lg text-zinc-400">/mo</span>
          </div>
        </div>

        <ControlSlider
          label="Slide Liam’s Age"
          value={activeAge}
          displayValue={`Age ${activeAge}`}
          min={35}
          max={65}
          accentColor="#FB923C"
          minLabel="35"
          maxLabel="65"
          onChange={setActiveAge}
        />

        <div className="rounded-xl border border-orange-400/25 bg-orange-400/10 p-3.5 text-sm text-zinc-100">
          At age <strong>{activeAge}</strong>, he has{' '}
          <strong className="font-mono text-orange-400 tabular-nums">
            {formatCompactCurrency(currentPoint.balance)}
          </strong>{' '}
          saved—paying almost 2× Micah’s monthly bill!
        </div>
      </motion.div>

      <div className="flex flex-col gap-5 rounded-3xl border border-zinc-800 bg-[#111116] p-6 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              Late start = way steeper climb
            </h3>
            <p className="mt-1 text-sm text-zinc-400">
              Turn on Micah’s line to see that head start!
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowMicah((p) => !p)}
            className={`cursor-pointer rounded-xl border px-4 py-2 text-xs font-bold transition-all whitespace-nowrap ${
              showMicah
                ? 'border-yellow-400 bg-yellow-400 text-black gold-glow'
                : 'border-yellow-400/50 bg-zinc-900 text-yellow-300 hover:bg-yellow-400/10'
            }`}
          >
            {showMicah ? 'Hide Micah’s Line' : 'Show Micah’s Line'}
          </button>
        </div>

        <GrowthChart
          primarySeries={liamSeries}
          primaryColor="#FB923C"
          primaryLabel="Liam (Started 35)"
          secondarySeries={showMicah ? micahOverlay : undefined}
          secondaryColor="#FACC15"
          secondaryLabel={showMicah ? 'Micah (Started 25)' : undefined}
          highlightAge={activeAge}
          onAgeSelect={openMilestone}
          height={275}
        />

        <div className="grid grid-cols-5 gap-2 border-t border-zinc-800 pt-4">
          {MILESTONE_AGES.map((age) => {
            const pt = liamSeries.find((p) => p.age === age);
            const active = activeAge === age;
            return (
              <button
                key={age}
                type="button"
                onClick={() => openMilestone(age)}
                className={`cursor-pointer rounded-xl border px-2 py-2.5 text-center transition-all hover:scale-105 ${
                  active
                    ? 'border-orange-400 bg-orange-400/15 text-orange-300'
                    : 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-orange-400/50'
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
            Next: Reality Check
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}

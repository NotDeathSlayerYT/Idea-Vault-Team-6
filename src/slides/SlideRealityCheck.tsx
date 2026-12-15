import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, AlertTriangle } from 'lucide-react';
import { ControlSlider } from '../components/ControlSlider';
import { GrowthChart } from '../components/GrowthChart';
import { PopupData } from '../components/PopupModal';
import { PeelStickyNote } from '../components/PeelStickyNote';
import {
  BASELINE_RATE,
  MARKET_SCENARIOS,
  MAYA_START_AGE,
  MarketScenarioId,
  RETIREMENT_AGE,
  TARGET_GOAL,
  buildGrowthSeries,
  calculateMonthlyNeeded,
  formatCompactCurrency,
} from '../utils/finance';

interface SlideRealityCheckProps {
  onNext: () => void;
  onOpenPopup: (popup: PopupData) => void;
}

export function SlideRealityCheck({ onNext, onOpenPopup }: SlideRealityCheckProps) {
  const [scenarioId, setScenarioId] = useState<MarketScenarioId>('steady');
  const [baseRate, setBaseRate] = useState(BASELINE_RATE);

  const baselineMonthly = useMemo(
    () => calculateMonthlyNeeded(TARGET_GOAL, MAYA_START_AGE, RETIREMENT_AGE, BASELINE_RATE),
    []
  );

  const activeScenario =
    MARKET_SCENARIOS.find((s) => s.id === scenarioId) ?? MARKET_SCENARIOS[0];

  const scenarioSeries = useMemo(() => {
    const years = RETIREMENT_AGE - MAYA_START_AGE;
    const rates = activeScenario.getYearlyRates(baseRate, years);
    return buildGrowthSeries(MAYA_START_AGE, RETIREMENT_AGE, baselineMonthly, baseRate, rates);
  }, [activeScenario, baseRate, baselineMonthly]);

  const steadyReference = useMemo(
    () => buildGrowthSeries(MAYA_START_AGE, RETIREMENT_AGE, baselineMonthly, BASELINE_RATE),
    [baselineMonthly]
  );

  const finalBalance = scenarioSeries[scenarioSeries.length - 1].balance;
  const hitsGoal = finalBalance >= TARGET_GOAL;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <motion.p
            layoutId="slide-kicker"
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            className="text-sm font-semibold text-orange-400"
          >
            Slide 5 · Reality Check
          </motion.p>
          <motion.h2
            layoutId="slide-heading"
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
          >
            5% Returns. <span className="text-yellow-400 gold-text-glow">No Guarantees.</span>
          </motion.h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 p-1">
          {MARKET_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => setScenarioId(sc.id)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-all whitespace-nowrap ${
                scenarioId === sc.id
                  ? 'bg-yellow-400 text-black gold-glow'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              {sc.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-zinc-800 bg-[#111116] p-6 lg:col-span-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                {activeScenario.label}
              </h3>
              <p className="text-xs text-zinc-400">{activeScenario.shortDesc}</p>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenPopup({
                  kicker: `Scenario · ${activeScenario.label}`,
                  title: 'What just happened?',
                  accent: hitsGoal ? 'maya' : 'jordan',
                  body: <p className="text-base text-zinc-200">{activeScenario.detail}</p>,
                })
              }
              className="cursor-pointer text-xs font-bold text-yellow-300 underline decoration-yellow-400/50 underline-offset-4"
            >
              Tap to explain
            </button>
          </div>

          <GrowthChart
            primarySeries={scenarioSeries}
            primaryColor={hitsGoal ? '#FACC15' : '#FB923C'}
            primaryLabel={activeScenario.label}
            secondarySeries={scenarioId !== 'steady' ? steadyReference : undefined}
            secondaryColor="#71717A"
            secondaryLabel={scenarioId !== 'steady' ? 'Smooth 5%' : undefined}
            showContributed={false}
            height={265}
          />
        </div>

        <div className="flex flex-col justify-between gap-5 rounded-3xl border border-zinc-800 bg-[#111116] p-6 lg:col-span-4">
          <ControlSlider
            label="Test Return Speed"
            value={baseRate}
            displayValue={`${baseRate.toFixed(1)}%`}
            min={2}
            max={8}
            step={0.5}
            accentColor="#FACC15"
            minLabel="Slow 2%"
            maxLabel="Hot 8%"
            onChange={setBaseRate}
          />

          <div className="rounded-2xl bg-black/60 p-5 text-center">
            <div className="text-xs text-zinc-400">Ending balance at 65</div>
            <div
              className={`mt-1 font-mono text-4xl font-bold tabular-nums ${
                hitsGoal ? 'text-yellow-400 gold-text-glow' : 'text-orange-400'
              }`}
            >
              {formatCompactCurrency(finalBalance)}
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-orange-400/30 bg-orange-400/10 p-3.5 text-xs leading-relaxed text-orange-100">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
            <span>
              {hitsGoal
                ? 'Hit $1M—but real-life prices will be higher by age 65!'
                : 'Missed $1M! Real markets drop and wobble along the way.'}
            </span>
          </div>
        </div>
      </div>

      {/* Spiral peel-off reality sticky notes */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            title: 'Stuff gets pricier',
            subtitle: 'Inflation effect',
            msg: 'A burger today won’t cost the same in 40 years. $1M later buys less than $1M right now.',
          },
          {
            title: 'Crashes really happen',
            subtitle: 'Market swings',
            msg: 'Markets drop like rollercoasters. Some years are way down before bouncing back up.',
          },
          {
            title: 'Fees sneak out cash',
            subtitle: 'Silent drain',
            msg: 'Even small yearly account fees quietly nibble away at your final pile over decades.',
          },
        ].map((card) => (
          <PeelStickyNote
            key={card.title}
            kicker="Peel to reveal"
            title={card.title}
            subtitle={card.subtitle}
            explanation={card.msg}
            accent="orange"
            minHeight="min-h-[146px]"
          />
        ))}
      </div>

      <div className="flex justify-end">
        <motion.button
          layoutId="cta-next"
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          type="button"
          onClick={onNext}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-yellow-400 px-6 py-2.5 text-sm font-bold text-black transition-all hover:bg-yellow-300 gold-glow whitespace-nowrap"
        >
          Next: Why Estimates?
          <ArrowRight className="h-4 w-4" />
        </motion.button>
      </div>
    </div>
  );
}

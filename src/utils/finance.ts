export interface GrowthPoint {
  age: number;
  year: number;
  balance: number;
  contributed: number;
  growth: number;
  annualReturnUsed: number;
}

export const TARGET_GOAL = 1_000_000;
export const RETIREMENT_AGE = 65;
export const MAYA_START_AGE = 25;
export const JORDAN_START_AGE = 35;
export const BASELINE_RATE = 5; // 5% annual return default

/**
 * Calculates the monthly contribution required to reach `target`
 * from `startAge` to `endAge` assuming monthly compounding.
 */
export function calculateMonthlyNeeded(
  target: number,
  startAge: number,
  endAge: number,
  annualRatePercent: number
): number {
  const months = Math.max(1, (endAge - startAge) * 12);
  const r = annualRatePercent / 100 / 12;

  if (Math.abs(r) < 1e-8) {
    return target / months;
  }

  return (target * r) / (Math.pow(1 + r, months) - 1);
}

/**
 * Builds an annual growth series (one point per age from startAge to endAge).
 * Supports an optional per-year return rate array to simulate market volatility.
 */
export function buildGrowthSeries(
  startAge: number,
  endAge: number,
  monthlyContribution: number,
  annualRatePercent: number,
  yearlyRatesOverride?: number[]
): GrowthPoint[] {
  const points: GrowthPoint[] = [];
  let balance = 0;
  let contributed = 0;

  points.push({
    age: startAge,
    year: 0,
    balance: 0,
    contributed: 0,
    growth: 0,
    annualReturnUsed: yearlyRatesOverride?.[0] ?? annualRatePercent,
  });

  const totalYears = Math.max(0, endAge - startAge);
  for (let year = 1; year <= totalYears; year++) {
    const rateForYear =
      yearlyRatesOverride && yearlyRatesOverride[year - 1] !== undefined
        ? yearlyRatesOverride[year - 1]
        : annualRatePercent;
    const monthlyRate = rateForYear / 100 / 12;

    for (let m = 0; m < 12; m++) {
      balance = (balance + monthlyContribution) * (1 + monthlyRate);
      contributed += monthlyContribution;
    }

    points.push({
      age: startAge + year,
      year,
      balance: Math.max(0, balance),
      contributed,
      growth: Math.max(0, balance) - contributed,
      annualReturnUsed: rateForYear,
    });
  }

  return points;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

export function formatCompactCurrency(value: number): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';
  if (abs >= 1_000_000) {
    return `${sign}$${(abs / 1_000_000).toFixed(2)}M`;
  }
  if (abs >= 1_000) {
    return `${sign}$${Math.round(abs / 1_000)}K`;
  }
  return `${sign}$${Math.round(abs)}`;
}

export type MarketScenarioId = 'steady' | 'early_crash' | 'late_crash' | 'flat_decade';

export interface MarketScenario {
  id: MarketScenarioId;
  label: string;
  shortDesc: string;
  detail: string;
  getYearlyRates: (baseRate: number, years: number) => number[];
}

export const MARKET_SCENARIOS: MarketScenario[] = [
  {
    id: 'steady',
    label: 'Steady 5%',
    shortDesc: 'Textbook smooth line',
    detail:
      'Assumes the exact same return every single year with zero crashes or surprises. Easy for math class—rare in real life.',
    getYearlyRates: (baseRate, years) => Array.from({ length: years }, () => baseRate),
  },
  {
    id: 'early_crash',
    label: 'Early Crash',
    shortDesc: 'Drop in years 3–5, then recover',
    detail:
      'A sharp downturn hits early when balances are still small. Investors who keep buying shares during the dip actually recover strongly.',
    getYearlyRates: (baseRate, years) =>
      Array.from({ length: years }, (_, i) => {
        if (i === 2) return -18;
        if (i === 3) return -12;
        if (i === 4) return 14;
        if (i === 5) return 11;
        return baseRate + 0.6;
      }),
  },
  {
    id: 'late_crash',
    label: 'Late Crash',
    shortDesc: 'Drop right before age 65',
    detail:
      'A major drop hits when the portfolio is largest. Losing 20% of $800K hurts far more in real dollars than losing 20% of $20K.',
    getYearlyRates: (baseRate, years) =>
      Array.from({ length: years }, (_, i) => {
        if (i === years - 4) return -22;
        if (i === years - 3) return -10;
        if (i === years - 2) return 9;
        return baseRate + 0.5;
      }),
  },
  {
    id: 'flat_decade',
    label: 'Flat Decade',
    shortDesc: '10 slow years near 1%',
    detail:
      'Markets sometimes move sideways for years. During a flat decade, patience matters because most progress comes from your own deposits.',
    getYearlyRates: (baseRate, years) =>
      Array.from({ length: years }, (_, i) => {
        if (i >= 5 && i < 15) return 1.0;
        return baseRate + 1.0;
      }),
  },
];

/**
 * Adjusts nominal balance into today's purchasing power after inflation.
 */
export function adjustForInflation(
  nominalValue: number,
  inflationRatePercent: number,
  years: number
): number {
  const factor = Math.pow(1 + inflationRatePercent / 100, years);
  return nominalValue / factor;
}

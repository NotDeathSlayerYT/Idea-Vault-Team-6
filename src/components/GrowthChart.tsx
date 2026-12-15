import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { GrowthPoint, formatCompactCurrency } from '../utils/finance';

interface GrowthChartProps {
  primarySeries: GrowthPoint[];
  primaryColor: string;
  primaryLabel: string;
  secondarySeries?: GrowthPoint[];
  secondaryColor?: string;
  secondaryLabel?: string;
  highlightAge?: number;
  targetGoal?: number;
  height?: number;
  showContributed?: boolean;
  onAgeSelect?: (age: number) => void;
}

export function GrowthChart({
  primarySeries,
  primaryColor,
  primaryLabel,
  secondarySeries,
  secondaryColor = '#94A3B8',
  secondaryLabel,
  highlightAge,
  targetGoal = 1_000_000,
  height = 270,
  showContributed = true,
  onAgeSelect,
}: GrowthChartProps) {
  const [hoveredAge, setHoveredAge] = useState<number | null>(null);

  const width = 680;
  const padding = { top: 24, right: 24, bottom: 36, left: 62 };
  const plotW = width - padding.left - padding.right;
  const plotH = height - padding.top - padding.bottom;

  const { minAge, maxAge, maxVal } = useMemo(() => {
    const allAges = [
      ...primarySeries.map((p) => p.age),
      ...(secondarySeries ? secondarySeries.map((p) => p.age) : []),
    ];
    const allVals = [
      targetGoal,
      ...primarySeries.map((p) => p.balance),
      ...(secondarySeries ? secondarySeries.map((p) => p.balance) : []),
    ];
    return {
      minAge: Math.min(...allAges),
      maxAge: Math.max(...allAges),
      maxVal: Math.max(targetGoal * 1.12, ...allVals) * 1.06,
    };
  }, [primarySeries, secondarySeries, targetGoal]);

  const xScale = (age: number) =>
    padding.left + ((age - minAge) / Math.max(1, maxAge - minAge)) * plotW;

  const yScale = (val: number) =>
    padding.top + plotH - (Math.min(maxVal, Math.max(0, val)) / maxVal) * plotH;

  const buildPath = (points: GrowthPoint[], key: 'balance' | 'contributed') =>
    points
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xScale(p.age).toFixed(1)} ${yScale(p[key]).toFixed(1)}`)
      .join(' ');

  const buildAreaPath = (points: GrowthPoint[], key: 'balance' | 'contributed') => {
    if (points.length === 0) return '';
    const top = buildPath(points, key);
    const lastX = xScale(points[points.length - 1].age).toFixed(1);
    const firstX = xScale(points[0].age).toFixed(1);
    const baseY = yScale(0).toFixed(1);
    return `${top} L ${lastX} ${baseY} L ${firstX} ${baseY} Z`;
  };

  const yTicks = [0, maxVal * 0.5, maxVal];
  const xTicks = [minAge, Math.round((minAge + maxAge) / 2), maxAge];

  const activeAge = hoveredAge ?? highlightAge ?? maxAge;
  const primaryActive =
    primarySeries.find((p) => p.age === activeAge) ??
    primarySeries[primarySeries.length - 1];
  const secondaryActive = secondarySeries?.find((p) => p.age === activeAge);

  const goalY = yScale(targetGoal);
  const gradId = `glow-area-${primaryLabel.replace(/[^a-zA-Z0-9]/g, '')}`;
  const filterId = `line-glow-${primaryLabel.replace(/[^a-zA-Z0-9]/g, '')}`;

  return (
    <div className="w-full select-none">
      {/* Clean Legend & Big Simple Readout */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{
                backgroundColor: primaryColor,
                boxShadow: `0 0 10px ${primaryColor}`,
              }}
            />
            <span className="font-semibold text-white">{primaryLabel}</span>
          </div>
          {showContributed && (
            <div className="flex items-center gap-2">
              <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-zinc-500" />
              <span>Your own cash</span>
            </div>
          )}
          {secondarySeries && secondaryLabel && (
            <div className="flex items-center gap-2">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: secondaryColor }}
              />
              <span className="font-semibold text-zinc-200">{secondaryLabel}</span>
            </div>
          )}
        </div>

        {primaryActive && (
          <div className="font-mono text-sm font-bold tabular-nums text-white">
            Age {primaryActive.age}:{' '}
            <span style={{ color: primaryColor }}>
              {formatCompactCurrency(primaryActive.balance)}
            </span>
            {secondaryActive && (
              <span className="ml-2 text-xs font-medium text-zinc-400">
                vs {formatCompactCurrency(secondaryActive.balance)}
              </span>
            )}
          </div>
        )}
      </div>

      {/* SVG Canvas */}
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label={`${primaryLabel} growth curve`}
        onMouseLeave={() => setHoveredAge(null)}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={primaryColor} stopOpacity="0.3" />
            <stop offset="100%" stopColor={primaryColor} stopOpacity="0.0" />
          </linearGradient>
          <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Minimal horizontal grid */}
        {yTicks.map((val, idx) => {
          const y = yScale(val);
          return (
            <g key={idx}>
              <line
                x1={padding.left}
                y1={y}
                x2={width - padding.right}
                y2={y}
                stroke="#272732"
                strokeWidth={1}
              />
              <text
                x={padding.left - 10}
                y={y + 4}
                textAnchor="end"
                className="fill-zinc-500 font-mono text-[11px] tabular-nums"
              >
                {formatCompactCurrency(val)}
              </text>
            </g>
          );
        })}

        {/* Goal line */}
        {goalY >= padding.top && goalY <= padding.top + plotH && (
          <g>
            <line
              x1={padding.left}
              y1={goalY}
              x2={width - padding.right}
              y2={goalY}
              stroke="#FACC15"
              strokeWidth={1.2}
              strokeDasharray="5 5"
              opacity={0.45}
            />
            <text
              x={padding.left + 8}
              y={goalY - 7}
              className="fill-yellow-300 font-mono text-[11px] font-semibold"
            >
              $1M Goal
            </text>
          </g>
        )}

        {/* Primary area */}
        <path d={buildAreaPath(primarySeries, 'balance')} fill={`url(#${gradId})`} />

        {/* Secondary comparison curve */}
        {secondarySeries && (
          <path
            d={buildPath(secondarySeries, 'balance')}
            fill="none"
            stroke={secondaryColor}
            strokeWidth={2.5}
            strokeDasharray="6 5"
            strokeLinecap="round"
            opacity={0.85}
          />
        )}

        {/* Contributed dashed line */}
        {showContributed && (
          <path
            d={buildPath(primarySeries, 'contributed')}
            fill="none"
            stroke="#71717A"
            strokeWidth={2}
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
        )}

        {/* Glowing primary line */}
        <motion.path
          d={buildPath(primarySeries, 'balance')}
          fill="none"
          stroke={primaryColor}
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#${filterId})`}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Active age dot with pulsing glow ring */}
        {primaryActive && (
          <g>
            <line
              x1={xScale(primaryActive.age)}
              y1={padding.top}
              x2={xScale(primaryActive.age)}
              y2={padding.top + plotH}
              stroke={primaryColor}
              strokeWidth={1.2}
              strokeDasharray="3 3"
              opacity={0.45}
            />
            <motion.circle
              cx={xScale(primaryActive.age)}
              cy={yScale(primaryActive.balance)}
              r={10}
              fill="none"
              stroke={primaryColor}
              strokeWidth={2}
              initial={{ scale: 0.8, opacity: 0.85 }}
              animate={{ scale: 2.1, opacity: 0 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
            />
            <circle
              cx={xScale(primaryActive.age)}
              cy={yScale(primaryActive.balance)}
              r={8}
              fill={primaryColor}
              stroke="#070709"
              strokeWidth={3}
              filter={`url(#${filterId})`}
            />
          </g>
        )}

        {secondaryActive && (
          <circle
            cx={xScale(secondaryActive.age)}
            cy={yScale(secondaryActive.balance)}
            r={6}
            fill={secondaryColor}
            stroke="#070709"
            strokeWidth={2.5}
          />
        )}

        {/* Clean X-axis labels */}
        {xTicks.map((age) => (
          <text
            key={age}
            x={xScale(age)}
            y={height - 10}
            textAnchor="middle"
            className="fill-zinc-400 font-mono text-[12px] font-medium tabular-nums"
          >
            Age {age}
          </text>
        ))}

        {/* Clickable scrub zones */}
        {primarySeries.map((pt) => {
          const sliceW = plotW / Math.max(1, primarySeries.length - 1);
          return (
            <rect
              key={pt.age}
              x={xScale(pt.age) - sliceW / 2}
              y={padding.top}
              width={sliceW}
              height={plotH}
              fill="transparent"
              className="cursor-pointer"
              onMouseEnter={() => setHoveredAge(pt.age)}
              onClick={() => onAgeSelect?.(pt.age)}
            />
          );
        })}
      </svg>
    </div>
  );
}

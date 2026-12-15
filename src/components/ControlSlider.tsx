import type { CSSProperties } from 'react';

interface ControlSliderProps {
  label: string;
  value: number;
  displayValue: string;
  min: number;
  max: number;
  step?: number;
  accentColor?: string;
  minLabel?: string;
  maxLabel?: string;
  onChange: (value: number) => void;
}

export function ControlSlider({
  label,
  value,
  displayValue,
  min,
  max,
  step = 1,
  accentColor = '#FACC15',
  minLabel,
  maxLabel,
  onChange,
}: ControlSliderProps) {
  const pct = ((value - min) / Math.max(0.0001, max - min)) * 100;

  return (
    <div className="w-full">
      <div className="mb-2.5 flex items-baseline justify-between gap-2">
        <label className="text-sm font-semibold text-zinc-200">{label}</label>
        <span
          className="font-mono text-base font-bold tabular-nums"
          style={{ color: accentColor }}
        >
          {displayValue}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="deck-slider"
        style={
          {
            '--slider-color': accentColor,
            background: `linear-gradient(to right, ${accentColor} ${pct}%, #272732 ${pct}%)`,
          } as CSSProperties
        }
      />
      {(minLabel || maxLabel) && (
        <div className="mt-1.5 flex justify-between font-mono text-[11px] text-zinc-500 tabular-nums">
          <span>{minLabel ?? min}</span>
          <span>{maxLabel ?? max}</span>
        </div>
      )}
    </div>
  );
}

"use client";

import { cn } from "@/lib/utils";
import { formatNaira } from "@/lib/credit-engine";

interface SliderProps {
  min: number;
  max: number;
  value: number;
  step?: number;
  onChange: (value: number) => void;
  className?: string;
}

export function Slider({
  min,
  max,
  value,
  step = 1000,
  onChange,
  className,
}: SliderProps) {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className={cn("w-full", className)}>
      <div className="flex justify-between text-xs text-muted mb-2">
        <span>{formatNaira(min)}</span>
        <span>{formatNaira(max)}</span>
      </div>
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-2 rounded-full appearance-none cursor-pointer bg-section accent-accent [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer"
          style={{
            background: `linear-gradient(to right, #E8620A ${percentage}%, #F0E8DC ${percentage}%)`,
          }}
        />
      </div>
      <p className="text-center mt-4 font-display text-2xl font-bold text-accent">
        {formatNaira(value)}
      </p>
    </div>
  );
}

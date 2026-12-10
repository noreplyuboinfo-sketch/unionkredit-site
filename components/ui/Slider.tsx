'use client';

import { cn } from '@/lib/utils';
import { ChangeEvent, InputHTMLAttributes } from 'react';

interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
}

export function Slider({ value, min, max, step = 1, onChange, className, ...props }: SliderProps) {
  const percentage = ((value - min) / (max - min)) * 100;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(Number(e.target.value));
  };

  return (
    <div className={cn('relative w-full py-3', className)}>
      <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-1.5 bg-slate-200 rounded-full" />
      <div
        className="absolute top-1/2 -translate-y-1/2 left-0 h-1.5 bg-brand rounded-full pointer-events-none"
        style={{ width: `${percentage}%` }}
      />
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={handleChange}
        className="relative z-10 w-full h-5 opacity-0 cursor-pointer"
        {...props}
      />
      <div
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 bg-white border-2 border-brand rounded-full pointer-events-none shadow-sm"
        style={{ left: `${percentage}%` }}
      />
    </div>
  );
}

'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  showText?: boolean;
  inverted?: boolean;
}

export const Logo = ({ className, showText = true, inverted = false }: LogoProps) => {
  return (
    <div className={cn('inline-flex items-center gap-2.5', className)}>
      <div
        className={cn(
          'flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-lg border',
          inverted
            ? 'bg-white text-ink border-white/20'
            : 'bg-brand text-white border-brand-dark/20'
        )}
      >
        <span className="font-display font-bold text-sm tracking-tight">UK</span>
      </div>

      {showText && (
        <span
          className={cn(
            'font-display font-bold text-lg tracking-tight',
            inverted ? 'text-white' : 'text-ink'
          )}
        >
          Union-Kredit
        </span>
      )}
    </div>
  );
};

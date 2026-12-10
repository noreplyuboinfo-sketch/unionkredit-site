import * as React from 'react';
import { cn } from '@/lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, hoverEffect = false, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-card bg-surface border border-line shadow-card',
        hoverEffect && 'transition-all duration-200 hover:shadow-cardHover hover:border-slate-300',
        className
      )}
      {...props}
    />
  )
);
Card.displayName = 'Card';

export { Card };

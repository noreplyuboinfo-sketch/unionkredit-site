import * as React from 'react';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
  withChevron?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', withChevron = false, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-lg text-sm sm:text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 disabled:pointer-events-none disabled:opacity-50',
          'h-12 px-6 py-2.5',
          variant === 'primary' &&
            'bg-brand text-white hover:bg-brand-dark shadow-sm',
          variant === 'outline' &&
            'border border-line bg-white text-ink hover:border-ink/30 hover:bg-slate-50',
          className
        )}
        {...props}
      >
        <span>{children}</span>
        {withChevron && <ArrowRight className="ml-2 h-4 w-4 shrink-0" />}
      </button>
    );
  }
);
Button.displayName = 'Button';

export { Button };

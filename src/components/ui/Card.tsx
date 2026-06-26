import { cn } from '@/lib/utils';
import { forwardRef } from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'interactive' | 'glow';
}

const variants = {
  default: 'bg-card border border-border',
  interactive:
    'bg-card border border-border hover:border-primary/30 hover:shadow-sm cursor-pointer transition-all duration-300',
  glow: 'bg-card border border-border/50 shadow-sm',
} as const;

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-xl p-5',
          'transition-all duration-300 ease-out',
          variants[variant],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

export { Card };
export type { CardProps };

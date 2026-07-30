import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib';
type Props = HTMLAttributes<HTMLDivElement> & { cols?: number | string; gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12; children?: ReactNode };
export function Grid({ cols = 2, gap = 4, className, children, style, ...props }: Props) {
  const template = typeof cols === 'number' ? `repeat(${cols}, minmax(0, 1fr))` : cols;
  return <div className={cn('grid', className)} style={{ gridTemplateColumns: template, gap: `var(--space-${gap})`, ...style }} {...props}>{children}</div>;
}

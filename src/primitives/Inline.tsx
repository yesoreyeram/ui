import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib';
type Props = HTMLAttributes<HTMLDivElement> & { gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12; align?: 'start' | 'center' | 'end' | 'stretch'; justify?: 'start' | 'center' | 'end' | 'between'; wrap?: boolean; children?: ReactNode };
const justifyMap = { start: 'justify-start', center: 'justify-center', end: 'justify-end', between: 'justify-between' } as const;
export function Inline({ gap = 3, align = 'center', justify = 'start', wrap = true, className, children, style, ...props }: Props) {
  return <div className={cn('flex', wrap && 'flex-wrap', justifyMap[justify], className)} style={{ gap: `var(--space-${gap})`, alignItems: align, ...style }} {...props}>{children}</div>;
}

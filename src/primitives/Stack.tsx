import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib';
type Props = HTMLAttributes<HTMLDivElement> & { gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 20 | 24; align?: 'start' | 'center' | 'end' | 'stretch'; children?: ReactNode };
export function Stack({ gap = 4, align = 'stretch', className, children, style, ...props }: Props) {
  return <div className={cn('flex flex-col', className)} style={{ gap: `var(--space-${gap})`, alignItems: align, ...style }} {...props}>{children}</div>;
}

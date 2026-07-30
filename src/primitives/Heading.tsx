import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib';
type Level = 1 | 2 | 3 | 4 | 5 | 6;
type Size = 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | 'display';
type Props = HTMLAttributes<HTMLHeadingElement> & { level?: Level; size?: Size; children?: ReactNode };
export function Heading({ level = 2, size, className, children, style, ...props }: Props) {
  const Component = `h${level}` as const;
  const resolved = size ?? ({ 1: '4xl', 2: '3xl', 3: '2xl', 4: 'xl', 5: 'lg', 6: 'lg' } as const)[level];
  return <Component className={cn('font-bold tracking-tight text-text', className)} style={{ fontSize: `var(--text-${resolved})`, lineHeight: 'var(--leading-tight)', ...style }} {...props}>{children}</Component>;
}

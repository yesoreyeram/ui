import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib';
type Props = HTMLAttributes<HTMLSpanElement> & { size?: 12 | 14 | 16 | 18 | 20 | 24 | 32; color?: string; children: ReactNode };
export function Icon({ size = 16, color = 'currentColor', className, children, style, ...props }: Props) { return <span aria-hidden="true" className={cn('inline-flex shrink-0 items-center justify-center', className)} style={{ width: size, height: size, color, ...style }} {...props}>{children}</span>; }

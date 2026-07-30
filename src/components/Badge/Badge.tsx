import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib';
type Variant = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
type Props = HTMLAttributes<HTMLSpanElement> & { variant?: Variant; tone?: 'soft' | 'solid'; children: ReactNode };
const soft = { neutral: 'bg-[hsl(var(--color-surface-subtle))] text-muted', primary: 'bg-primary/10 text-primary', success: 'bg-success/10 text-success', warning: 'bg-warning/15 text-warning', danger: 'bg-danger/10 text-danger', info: 'bg-info/10 text-info' };
const solid = { neutral: 'bg-muted text-white', primary: 'bg-primary text-white', success: 'bg-success text-white', warning: 'bg-warning text-[hsl(222_47%_11%)]', danger: 'bg-danger text-white', info: 'bg-info text-white' };
export function Badge({ variant = 'neutral', tone = 'soft', className, children, ...props }: Props) { return <span className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold', tone === 'soft' ? soft[variant] : solid[variant], className)} {...props}>{children}</span>; }

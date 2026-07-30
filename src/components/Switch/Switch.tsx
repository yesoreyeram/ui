import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib';
type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> & { checked?: boolean; onCheckedChange?: (checked: boolean) => void; label?: string };
export function Switch({ checked = false, onCheckedChange, label, className, ...props }: Props) { return <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onCheckedChange?.(!checked)} className={cn('ds-focus inline-flex h-6 w-11 items-center rounded-full border border-border transition', checked ? 'bg-primary' : 'bg-[hsl(var(--color-surface-subtle))]', className)} {...props}><span className={cn('h-5 w-5 rounded-full bg-white shadow-sm transition', checked ? 'translate-x-5' : 'translate-x-0.5')} /></button>; }

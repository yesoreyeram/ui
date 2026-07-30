import type { InputHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib';
type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { label?: ReactNode; description?: ReactNode };
export function Checkbox({ label, description, className, ...props }: Props) { return <label className="flex items-start gap-2 text-sm text-text"><input type="checkbox" className={cn('ds-focus mt-0.5 h-4 w-4 rounded border-border accent-[hsl(var(--color-primary))]', className)} {...props} /><span>{label}<span className="block text-muted">{description}</span></span></label>; }

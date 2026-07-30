import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib';
type Props = HTMLAttributes<HTMLSpanElement> & { children: ReactNode; onDismiss?: () => void; dismissLabel?: string };
export function Tag({ children, onDismiss, dismissLabel = 'Remove tag', className, ...props }: Props) { return <span className={cn('inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-1 text-sm text-text', className)} {...props}>{children}{onDismiss && <button type="button" aria-label={dismissLabel} onClick={onDismiss} className="ds-focus rounded-sm px-1 text-muted hover:text-text">×</button>}</span>; }

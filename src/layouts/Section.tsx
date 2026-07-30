import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib';
export function Section({ title, description, children, className, ...props }: HTMLAttributes<HTMLElement> & { title?: string; description?: string; children: ReactNode }) { return <section className={cn('space-y-4', className)} {...props}>{(title || description) && <div><h2 className="text-xl font-bold tracking-tight text-text">{title}</h2>{description && <p className="mt-1 text-sm text-muted">{description}</p>}</div>}{children}</section>; }

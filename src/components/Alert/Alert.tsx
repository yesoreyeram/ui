import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib';
type Variant = 'success' | 'warning' | 'danger' | 'info';
type Props = HTMLAttributes<HTMLDivElement> & { variant?: Variant; title?: string; icon?: ReactNode; children: ReactNode };
const styles = { success: 'border-success/30 bg-success/10 text-success', warning: 'border-warning/40 bg-warning/10 text-warning', danger: 'border-danger/30 bg-danger/10 text-danger', info: 'border-info/30 bg-info/10 text-info' };
export function Alert({ variant = 'info', title, icon, children, className, ...props }: Props) { return <div role="status" className={cn('flex gap-3 rounded-lg border p-4', styles[variant], className)} {...props}><span>{icon ?? '●'}</span><div>{title && <p className="font-semibold">{title}</p>}<div className="text-sm text-text">{children}</div></div></div>; }
export const Banner = Alert;

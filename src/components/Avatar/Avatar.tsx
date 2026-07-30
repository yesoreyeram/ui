import type { HTMLAttributes } from 'react';
import { cn } from '../../lib';
type Props = HTMLAttributes<HTMLDivElement> & { src?: string; name: string; size?: 'sm' | 'md' | 'lg'; status?: 'online' | 'away' | 'busy' | 'offline' };
const sizes = { sm: 'h-8 w-8 text-xs', md: 'h-10 w-10 text-sm', lg: 'h-12 w-12 text-base' };
const statusColor = { online: 'bg-success', away: 'bg-warning', busy: 'bg-danger', offline: 'bg-muted' };
const initials = (name: string) => name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase();
export function Avatar({ src, name, size = 'md', status, className, ...props }: Props) { return <div className={cn('relative inline-flex shrink-0 items-center justify-center rounded-full bg-primary/10 font-bold text-primary', sizes[size], className)} title={name} {...props}>{src ? <img src={src} alt={name} className="h-full w-full rounded-full object-cover" /> : initials(name)}{status && <span className={cn('absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-surface', statusColor[status])} />}</div>; }

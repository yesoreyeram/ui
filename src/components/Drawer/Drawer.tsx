import { useEffect, type ReactNode } from 'react';
import { cn } from '../../lib';
type Props = { open: boolean; onOpenChange: (open: boolean) => void; title: string; side?: 'left' | 'right'; children: ReactNode; footer?: ReactNode };
export function Drawer({ open, onOpenChange, title, side = 'right', children, footer }: Props) {
  useEffect(() => { if (!open) return; const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onOpenChange(false); }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); }, [open, onOpenChange]);
  if (!open) return null;
  return <div className="fixed inset-0 z-[var(--z-overlay)]"><button aria-label="Close drawer overlay" className="absolute inset-0 bg-black/45" onClick={() => onOpenChange(false)} /><aside role="dialog" aria-modal="true" aria-labelledby="drawer-title" className={cn('absolute top-0 flex h-full w-full max-w-md flex-col border-border bg-surface shadow-xl', side === 'right' ? 'right-0 border-l' : 'left-0 border-r')}><header className="flex items-center justify-between border-b border-border p-5"><h2 id="drawer-title" className="text-lg font-bold">{title}</h2><button className="ds-focus rounded-md px-2 py-1" onClick={() => onOpenChange(false)}>×</button></header><div className="flex-1 overflow-auto p-5">{children}</div>{footer && <footer className="border-t border-border p-5">{footer}</footer>}</aside></div>;
}

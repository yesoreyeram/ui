import { useEffect, type ReactNode } from 'react';
import { Button } from '../Button';
type Props = { open: boolean; onOpenChange: (open: boolean) => void; title: string; description?: string; footer?: ReactNode; children: ReactNode };
export function Modal({ open, onOpenChange, title, description, footer, children }: Props) {
  useEffect(() => { if (!open) return; const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onOpenChange(false); }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); }, [open, onOpenChange]);
  if (!open) return null;
  return <div className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center p-4" role="presentation"><button aria-label="Close dialog overlay" className="absolute inset-0 bg-black/50" onClick={() => onOpenChange(false)} /><section role="dialog" aria-modal="true" aria-labelledby="dialog-title" aria-describedby={description ? 'dialog-description' : undefined} className="relative w-full max-w-lg rounded-xl border border-border bg-surface shadow-xl"><div className="border-b border-border p-5"><div className="flex items-start justify-between gap-4"><div><h2 id="dialog-title" className="text-xl font-bold">{title}</h2>{description && <p id="dialog-description" className="mt-1 text-sm text-muted">{description}</p>}</div><Button variant="ghost" iconOnly onClick={() => onOpenChange(false)}>Close</Button></div></div><div className="p-5">{children}</div>{footer && <div className="border-t border-border p-5">{footer}</div>}</section></div>;
}
export const Dialog = Modal;

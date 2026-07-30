import type { ReactNode } from 'react';
import { Button } from '../Button';
type ToastItem = { id: string; title: string; description?: ReactNode; variant?: 'success' | 'danger' | 'info' };
export function Toast({ toast, onDismiss }: { toast: ToastItem; onDismiss: (id: string) => void }) { return <div role="status" className="rounded-lg border border-border bg-surface p-4 shadow-lg"><div className="flex items-start justify-between gap-3"><div><p className="font-semibold">{toast.title}</p>{toast.description && <p className="text-sm text-muted">{toast.description}</p>}</div><Button variant="ghost" size="sm" iconOnly onClick={() => onDismiss(toast.id)}>Dismiss</Button></div></div>; }
export function Toaster({ toasts, onDismiss }: { toasts: ToastItem[]; onDismiss: (id: string) => void }) { return <div className="fixed bottom-4 right-4 z-[var(--z-toast)] space-y-3">{toasts.map((toast) => <Toast key={toast.id} toast={toast} onDismiss={onDismiss} />)}</div>; }
export type { ToastItem };

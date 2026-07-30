import type { ReactNode } from 'react';
import { cn } from '../../lib';
type Item = { id: string; label: ReactNode; content: ReactNode };
type Props = { items: Item[]; value: string; onValueChange: (value: string) => void };
export function Tabs({ items, value, onValueChange }: Props) { const active = items.find((item) => item.id === value) ?? items[0]; return <div><div role="tablist" className="flex gap-1 border-b border-border">{items.map((item) => <button key={item.id} role="tab" aria-selected={item.id === active?.id} aria-controls={`${item.id}-panel`} id={`${item.id}-tab`} onClick={() => onValueChange(item.id)} className={cn('ds-focus rounded-t-md px-3 py-2 text-sm font-semibold', item.id === active?.id ? 'border-b-2 border-primary text-primary' : 'text-muted hover:text-text')}>{item.label}</button>)}</div>{active && <div id={`${active.id}-panel`} role="tabpanel" aria-labelledby={`${active.id}-tab`} className="py-4">{active.content}</div>}</div>; }

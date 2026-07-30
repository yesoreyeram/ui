import { useState } from 'react';
import { cn } from '../lib';
import { Button } from '../components';
const nav = [
  { section: 'Operate', items: ['Overview', 'Analytics', 'Customers', 'Incidents'] },
  { section: 'Configure', items: ['Projects', 'Automation', 'Integrations', 'Settings'] },
];
export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  return <aside className={cn('hidden border-r border-border bg-surface transition-all lg:flex lg:flex-col', collapsed ? 'w-20' : 'w-72')} aria-label="Primary"><div className="flex h-16 items-center gap-3 border-b border-border px-5"><div className="grid h-9 w-9 place-items-center rounded-lg bg-primary font-bold text-white">S</div>{!collapsed && <div><p className="font-bold">Stacks Admin</p><p className="text-xs text-muted">Design system</p></div>}</div><nav className="flex-1 space-y-6 p-4">{nav.map((group) => <div key={group.section}>{!collapsed && <p className="mb-2 px-2 text-xs font-bold uppercase tracking-wide text-muted">{group.section}</p>}<div className="space-y-1">{group.items.map((item, index) => <a key={item} href="#overview" aria-current={item === 'Overview' ? 'page' : undefined} className={cn('ds-focus flex items-center gap-3 rounded-md px-3 py-2 text-sm font-semibold', item === 'Overview' ? 'bg-primary/10 text-primary' : 'text-muted hover:bg-[hsl(var(--color-surface-subtle))] hover:text-text')}><span aria-hidden="true">{['◫','◇','◎','⚑'][index % 4]}</span>{!collapsed && item}</a>)}</div></div>)}</nav><div className="border-t border-border p-4"><Button size="sm" variant="ghost" onClick={() => setCollapsed((value) => !value)}>{collapsed ? '→' : 'Collapse'}</Button></div></aside>;
}

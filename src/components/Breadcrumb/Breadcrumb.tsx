import type { ReactNode } from 'react';
type Item = { label: ReactNode; href?: string };
export function Breadcrumb({ items }: { items: Item[] }) { return <nav aria-label="Breadcrumb"><ol className="flex flex-wrap items-center gap-2 text-sm text-muted">{items.map((item, index) => <li key={index} className="flex items-center gap-2">{index > 0 && <span aria-hidden="true">/</span>}{item.href ? <a className="ds-focus rounded-sm hover:text-text" href={item.href}>{item.label}</a> : <span aria-current="page" className="text-text">{item.label}</span>}</li>)}</ol></nav>; }

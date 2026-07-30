import type { ReactNode } from 'react';
import { Card } from '../Card';
import { Badge } from '../Badge';
type Props = { label: string; value: string; delta?: string; deltaTone?: 'success' | 'danger' | 'neutral'; icon?: ReactNode };
export function StatCard({ label, value, delta, deltaTone = 'neutral', icon }: Props) { return <Card><Card.Body><div className="flex items-start justify-between"><div><p className="text-sm font-medium text-muted">{label}</p><p className="mt-2 text-3xl font-bold tracking-tight text-text">{value}</p></div>{icon}</div><div className="mt-4 flex items-center justify-between gap-3">{delta && <Badge variant={deltaTone === 'neutral' ? 'neutral' : deltaTone}>{delta}</Badge>}<div className="flex h-8 flex-1 items-end gap-1" aria-hidden="true">{[30, 52, 42, 70, 58, 86, 76].map((height, index) => <span key={index} className="flex-1 rounded-sm bg-primary/25" style={{ height: `${height}%` }} />)}</div></div></Card.Body></Card>; }

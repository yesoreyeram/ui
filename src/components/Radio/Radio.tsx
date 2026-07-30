import type { InputHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib';
type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { label?: ReactNode; description?: ReactNode };
export function Radio({ label, description, className, ...props }: RadioProps) { return <label className="flex items-start gap-2 text-sm text-text"><input type="radio" className={cn('ds-focus mt-0.5 h-4 w-4 border-border accent-[hsl(var(--color-primary))]', className)} {...props} /><span>{label}<span className="block text-muted">{description}</span></span></label>; }
type GroupProps = { legend: string; name: string; options: { value: string; label: ReactNode; description?: ReactNode }[]; value?: string; onChange?: (value: string) => void };
export function RadioGroup({ legend, name, options, value, onChange }: GroupProps) { return <fieldset className="space-y-2"><legend className="text-sm font-semibold text-text">{legend}</legend>{options.map((option) => <Radio key={option.value} name={name} value={option.value} checked={value === option.value} onChange={() => onChange?.(option.value)} label={option.label} description={option.description} />)}</fieldset>; }

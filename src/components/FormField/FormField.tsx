import type { LabelHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib';
export function Label({ className, ...props }: LabelHTMLAttributes<HTMLLabelElement>) { return <label className={cn('text-sm font-semibold text-text', className)} {...props} />; }
type Props = { label?: string; htmlFor?: string; helpText?: ReactNode; error?: ReactNode; children: ReactNode };
export function FormField({ label, htmlFor, helpText, error, children }: Props) { return <div className="space-y-1.5">{label && <Label htmlFor={htmlFor}>{label}</Label>}{children}{error ? <p className="text-sm text-danger" id={htmlFor ? `${htmlFor}-error` : undefined}>{error}</p> : helpText ? <p className="text-sm text-muted" id={htmlFor ? `${htmlFor}-help` : undefined}>{helpText}</p> : null}</div>; }

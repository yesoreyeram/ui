import type { InputHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib';
import { FormField } from '../FormField';
type Props = InputHTMLAttributes<HTMLInputElement> & { label?: string; helpText?: ReactNode; error?: ReactNode; leadingIcon?: ReactNode; trailingIcon?: ReactNode };
export function Input({ label, helpText, error, leadingIcon, trailingIcon, id, className, ...props }: Props) {
  return <FormField label={label} htmlFor={id} helpText={helpText} error={error}><div className="relative">{leadingIcon && <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">{leadingIcon}</span>}<input id={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : helpText ? `${id}-help` : undefined} className={cn('ds-input ds-focus', leadingIcon && 'pl-9', trailingIcon && 'pr-9', className)} {...props} />{trailingIcon && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted">{trailingIcon}</span>}</div></FormField>;
}

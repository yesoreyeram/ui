import type { ReactNode, SelectHTMLAttributes } from 'react';
import { cn } from '../../lib';
import { FormField } from '../FormField';
type Props = SelectHTMLAttributes<HTMLSelectElement> & { label?: string; helpText?: ReactNode; error?: ReactNode; options: { value: string; label: string }[] };
export function Select({ label, helpText, error, options, id, className, ...props }: Props) { return <FormField label={label} htmlFor={id} helpText={helpText} error={error}><select id={id} aria-invalid={Boolean(error)} className={cn('ds-input ds-focus appearance-none bg-[linear-gradient(45deg,transparent_50%,currentColor_50%),linear-gradient(135deg,currentColor_50%,transparent_50%)] bg-[length:5px_5px,5px_5px] bg-[position:calc(100%-18px)_50%,calc(100%-13px)_50%] bg-no-repeat pr-9', className)} {...props}>{options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></FormField>; }

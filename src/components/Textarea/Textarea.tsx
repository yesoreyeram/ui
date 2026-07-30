import type { ReactNode, TextareaHTMLAttributes } from 'react';
import { cn } from '../../lib';
import { FormField } from '../FormField';
type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; helpText?: ReactNode; error?: ReactNode };
export function Textarea({ label, helpText, error, id, className, ...props }: Props) { return <FormField label={label} htmlFor={id} helpText={helpText} error={error}><textarea id={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : helpText ? `${id}-help` : undefined} className={cn('ds-input ds-focus min-h-28 resize-y', className)} {...props} /></FormField>; }

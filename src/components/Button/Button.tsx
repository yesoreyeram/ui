import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib';
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg';
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: ButtonSize; loading?: boolean; iconOnly?: boolean; leftIcon?: ReactNode; rightIcon?: ReactNode };
const variants = { primary: 'bg-primary text-white hover:bg-[hsl(var(--color-primary-hover))] border-transparent shadow-sm', secondary: 'bg-surface text-text border-border hover:bg-[hsl(var(--color-surface-subtle))]', ghost: 'border-transparent text-text hover:bg-[hsl(var(--color-surface-subtle))]', danger: 'bg-danger text-white border-transparent hover:brightness-95', link: 'border-transparent text-primary hover:underline px-0 shadow-none' };
const sizes = { sm: 'h-8 gap-1.5 px-3 text-sm', md: 'h-10 gap-2 px-4 text-sm', lg: 'h-12 gap-2.5 px-5 text-base' };
export function Button({ variant = 'secondary', size = 'md', loading = false, iconOnly = false, leftIcon, rightIcon, className, children, disabled, type = 'button', ...props }: Props) {
  return <button type={type} disabled={disabled || loading} aria-busy={loading || undefined} className={cn('ds-focus inline-flex items-center justify-center rounded-md border font-semibold transition disabled:cursor-not-allowed disabled:opacity-55', variants[variant], sizes[size], iconOnly && 'aspect-square px-0', className)} {...props}>{loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />}{!loading && leftIcon}{iconOnly ? <span className="sr-only">{children}</span> : children}{!loading && rightIcon}</button>;
}

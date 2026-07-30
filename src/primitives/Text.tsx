import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib';
type Props = HTMLAttributes<HTMLParagraphElement> & { as?: 'p' | 'span' | 'div'; size?: 'xs' | 'sm' | 'base' | 'md' | 'lg' | 'xl'; weight?: 'regular' | 'medium' | 'semibold' | 'bold'; tone?: 'default' | 'muted' | 'subtle' | 'primary' | 'danger' | 'success'; truncate?: boolean; children?: ReactNode };
const weights = { regular: 'font-normal', medium: 'font-medium', semibold: 'font-semibold', bold: 'font-bold' };
const tones = { default: 'text-text', muted: 'text-muted', subtle: 'text-[hsl(var(--color-text-subtle))]', primary: 'text-primary', danger: 'text-danger', success: 'text-success' };
export function Text({ as: Component = 'p', size = 'base', weight = 'regular', tone = 'default', truncate, className, children, style, ...props }: Props) { return <Component className={cn(weights[weight], tones[tone], truncate && 'truncate', className)} style={{ fontSize: `var(--text-${size})`, ...style }} {...props}>{children}</Component>; }

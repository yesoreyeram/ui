import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Button, type ButtonSize, type ButtonVariant } from '../Button';
type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & { label: string; icon: ReactNode; variant?: ButtonVariant; size?: ButtonSize };
export function IconButton({ label, icon, ...props }: Props) { return <Button iconOnly aria-label={label} {...props}>{icon}</Button>; }

import type { HTMLAttributes } from 'react';
import { cn } from '../lib';
type Props = HTMLAttributes<HTMLHRElement> & { orientation?: 'horizontal' | 'vertical' };
export function Divider({ orientation = 'horizontal', className, ...props }: Props) { return <hr aria-orientation={orientation} className={cn('border-border', orientation === 'vertical' ? 'h-auto w-px border-l border-t-0' : 'w-full border-t', className)} {...props} />; }

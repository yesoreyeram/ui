import type { HTMLAttributes } from 'react';
type Props = HTMLAttributes<HTMLDivElement> & { size?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 20 | 24; axis?: 'x' | 'y' };
export function Spacer({ size = 4, axis = 'y', style, ...props }: Props) { return <div aria-hidden="true" style={{ [axis === 'y' ? 'height' : 'width']: `var(--space-${size})`, flexShrink: 0, ...style }} {...props} />; }

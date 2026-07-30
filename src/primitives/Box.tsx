import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

type BoxProps<T extends ElementType> = { as?: T; className?: string; children?: ReactNode } & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className' | 'children'>;
export function Box<T extends ElementType = 'div'>({ as, className, children, ...props }: BoxProps<T>) {
  const Component = as ?? 'div';
  return <Component className={className} {...props}>{children}</Component>;
}

import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib';
function Root({ className, ...props }: HTMLAttributes<HTMLDivElement>) { return <div className={cn('ds-surface rounded-lg bg-surface', className)} {...props} />; }
function Header({ className, ...props }: HTMLAttributes<HTMLDivElement>) { return <div className={cn('border-b border-border px-5 py-4', className)} {...props} />; }
function Body({ className, ...props }: HTMLAttributes<HTMLDivElement>) { return <div className={cn('p-5', className)} {...props} />; }
function Footer({ className, ...props }: HTMLAttributes<HTMLDivElement>) { return <div className={cn('border-t border-border px-5 py-4', className)} {...props} />; }
export const Card = Object.assign(Root, { Header, Body, Footer });
export type CardProps = { children?: ReactNode } & HTMLAttributes<HTMLDivElement>;

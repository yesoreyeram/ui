import type { ReactNode } from 'react';
import { Breadcrumb } from '../components';
import { Heading, Text } from '../primitives';
type Crumb = { label: ReactNode; href?: string };
type Props = { title: string; subtitle?: string; breadcrumbs?: Crumb[]; actions?: ReactNode };
export function PageHeader({ title, subtitle, breadcrumbs, actions }: Props) { return <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"> <div className="space-y-2">{breadcrumbs && <Breadcrumb items={breadcrumbs} />}<Heading level={1} size="3xl">{title}</Heading>{subtitle && <Text tone="muted">{subtitle}</Text>}</div>{actions && <div className="flex gap-2">{actions}</div>}</div>; }

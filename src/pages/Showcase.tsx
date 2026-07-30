import { useMemo, useState } from 'react';
import { AppShell, PageHeader, Section } from '../layouts';
import { Container, Grid, Heading, Inline, Stack, Text, Divider, VisuallyHidden, Icon } from '../primitives';
import { Alert, Avatar, Badge, Button, Card, Checkbox, Drawer, DropdownMenu, IconButton, Input, Modal, Pagination, Progress, RadioGroup, SearchInput, Select, Skeleton, Spinner, StatCard, Switch, Table, Tabs, Tag, Textarea, type ToastItem, Toaster, Tooltip } from '../components';

type Account = { id: string; company: string; owner: string; plan: string; health: string; users: number; revenue: string };
const accounts: Account[] = [
  { id: '1', company: 'Acme Systems', owner: 'Riley Stone', plan: 'Enterprise', health: 'Healthy', users: 1284, revenue: '$84,200' },
  { id: '2', company: 'Northstar Bank', owner: 'Maya Chen', plan: 'Business', health: 'Watch', users: 482, revenue: '$31,900' },
  { id: '3', company: 'Orbit Labs', owner: 'Jon Bell', plan: 'Enterprise', health: 'Healthy', users: 936, revenue: '$65,450' },
  { id: '4', company: 'Helio Retail', owner: 'Priya Shah', plan: 'Teams', health: 'Risk', users: 144, revenue: '$9,820' },
];

export function Showcase() {
  const [darkHeroToast, setDarkHeroToast] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [switchOn, setSwitchOn] = useState(true);
  const [radio, setRadio] = useState('standard');
  const [tab, setTab] = useState('tokens');
  const [page, setPage] = useState(1);
  const [sortKey, setSortKey] = useState<keyof Account>('company');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const sortedRows = useMemo(() => [...accounts].sort((a, b) => String(a[sortKey]).localeCompare(String(b[sortKey])) * (sortDirection === 'asc' ? 1 : -1)), [sortDirection, sortKey]);
  const addToast = () => setToasts((items) => [...items, { id: crypto.randomUUID(), title: 'Workflow published', description: 'Automation changes are now active.', variant: 'success' }]);
  const sort = (key: keyof Account) => { setSortKey(key); setSortDirection((direction) => (key === sortKey && direction === 'asc' ? 'desc' : 'asc')); };

  return <AppShell>
    <div className="space-y-10">
      <section className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 text-white shadow-xl">
        <Container size="xl" className="relative py-16 sm:py-20">
          <div className="absolute right-10 top-10 h-64 w-64 rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />
          <Stack gap={6} className="relative max-w-4xl">
            <Badge variant="primary" tone="solid">Inspired by Stack Overflow Internal</Badge>
            <Heading level={1} size="display" className="text-white">An enterprise design system for <span className="text-primary">admin portals</span></Heading>
            <Text size="xl" className="max-w-3xl text-slate-300">Dense dashboard surfaces, accessible components, strong tokens, and dark-mode-ready patterns for complex operational software.</Text>
            <Inline gap={3}><Button variant="primary" size="lg" onClick={() => setDarkHeroToast(true)}>Explore components</Button><Button variant="secondary" size="lg" className="border-slate-600 bg-slate-900 text-white hover:bg-slate-800">View tokens</Button></Inline>
          </Stack>
        </Container>
      </section>

      <PageHeader title="Operations overview" subtitle="A cohesive dashboard preview using the same tokens and components." breadcrumbs={[{ label: 'Home', href: '#' }, { label: 'Dashboard' }]} actions={<><Button variant="secondary" onClick={() => setDrawerOpen(true)}>Open drawer</Button><Button variant="primary" onClick={addToast}>Publish</Button></>} />

      <Grid cols="repeat(auto-fit, minmax(220px, 1fr))" gap={4}>
        <StatCard label="Monthly recurring revenue" value="$191.4k" delta="+12.8%" deltaTone="success" />
        <StatCard label="Active seats" value="18,420" delta="+842" deltaTone="success" />
        <StatCard label="Open incidents" value="7" delta="-3" deltaTone="success" />
        <StatCard label="Risk accounts" value="14" delta="+2" deltaTone="danger" />
      </Grid>

      <Grid cols="1fr" gap={4} className="xl:[grid-template-columns:minmax(0,2fr)_minmax(280px,1fr)]">
        <Card><Card.Header><Heading level={2} size="xl">Usage trend</Heading><Text tone="muted" size="sm">Requests and automated resolutions over time.</Text></Card.Header><Card.Body><div className="flex h-72 items-end gap-2 rounded-lg bg-[hsl(var(--color-surface-subtle))] p-4" aria-label="Chart placeholder">{[42, 64, 58, 73, 69, 88, 74, 92, 86, 96, 90, 100].map((height, index) => <div key={index} className="flex flex-1 flex-col justify-end gap-1"><span className="rounded-t bg-primary/80" style={{ height: `${height}%` }} /><span className="h-8 rounded-t bg-info/35" /></div>)}</div></Card.Body></Card>
        <Card><Card.Header><Heading level={2} size="xl">Activity</Heading></Card.Header><Card.Body><Stack gap={4}>{['SAML policy updated', 'New escalation rule', 'Quarterly report exported', 'Integration token rotated'].map((item, index) => <Inline key={item} align="start" wrap={false}><Avatar name={['Maya Chen','Riley Stone','Priya Shah','Jon Bell'][index] ?? 'User'} size="sm" /><div><p className="font-semibold text-text">{item}</p><p className="text-sm text-muted">{index + 2} hours ago</p></div></Inline>)}</Stack></Card.Body></Card>
      </Grid>

      <Card><Card.Header><Inline justify="between"><div><Heading level={2} size="xl">Customer accounts</Heading><Text tone="muted" size="sm">Sortable, sticky-header, zebra-ready table.</Text></div><SearchInput className="max-w-xs" /></Inline></Card.Header><Card.Body><Table<Account> rows={sortedRows} stickyHeader zebra sortKey={sortKey} sortDirection={sortDirection} onSort={sort} columns={[{ key: 'company', header: 'Company', sortable: true }, { key: 'owner', header: 'Owner', sortable: true }, { key: 'plan', header: 'Plan' }, { key: 'health', header: 'Health', render: (row) => <Badge variant={row.health === 'Healthy' ? 'success' : row.health === 'Watch' ? 'warning' : 'danger'}>{row.health}</Badge> }, { key: 'users', header: 'Users', sortable: true, align: 'right' }, { key: 'revenue', header: 'Revenue', align: 'right' }]} /></Card.Body></Card>

      <Section title="Component library" description="Living documentation for every primitive and base component.">
        <Grid cols="repeat(auto-fit, minmax(320px, 1fr))" gap={4}>
          <Card><Card.Header><Heading level={3} size="lg">Buttons</Heading></Card.Header><Card.Body><Stack gap={4}><Inline>{(['primary','secondary','ghost','danger','link'] as const).map((variant) => <Button key={variant} variant={variant}>{variant}</Button>)}</Inline><Inline><Button size="sm">Small</Button><Button size="md">Medium</Button><Button size="lg">Large</Button><Button loading>Loading</Button><IconButton label="Settings" icon={<span aria-hidden="true">⚙</span>} /></Inline></Stack></Card.Body></Card>
          <Card><Card.Header><Heading level={3} size="lg">Forms</Heading></Card.Header><Card.Body><Stack gap={4}><Input label="Project name" placeholder="Internal knowledge base" helpText="Use a clear, searchable name." /><Textarea label="Description" placeholder="Describe this workspace" /><Select label="Region" options={[{ value: 'us', label: 'United States' }, { value: 'eu', label: 'Europe' }]} /><Checkbox label="Require SSO" description="Members authenticate through your identity provider." /><RadioGroup legend="Density" name="density" value={radio} onChange={setRadio} options={[{ value: 'compact', label: 'Compact' }, { value: 'standard', label: 'Standard' }]} /><Inline><Switch checked={switchOn} onCheckedChange={setSwitchOn} label="Enable automation" /><span className="text-sm text-muted">Automation {switchOn ? 'enabled' : 'disabled'}</span></Inline></Stack></Card.Body></Card>
          <Card><Card.Header><Heading level={3} size="lg">Feedback</Heading></Card.Header><Card.Body><Stack gap={4}><Alert variant="info" title="Deployment queued">Your release will start after current checks complete.</Alert><Inline>{(['neutral','primary','success','warning','danger','info'] as const).map((variant) => <Badge key={variant} variant={variant}>{variant}</Badge>)}</Inline><Inline><Tag onDismiss={() => undefined}>api</Tag><Tag>enterprise</Tag></Inline><Progress value={68} /><Spinner /><Skeleton className="h-12 w-full" /></Stack></Card.Body></Card>
          <Card><Card.Header><Heading level={3} size="lg">Overlays</Heading></Card.Header><Card.Body><Inline><Button onClick={() => setModalOpen(true)}>Open modal</Button><Button onClick={() => setDrawerOpen(true)}>Open drawer</Button><Tooltip content="Contextual help with focus support"><Button variant="secondary">Tooltip</Button></Tooltip><DropdownMenu trigger={<Button variant="secondary">Menu</Button>} items={[{ label: 'Duplicate', onSelect: () => undefined }, { label: 'Archive', onSelect: () => undefined }, { label: 'Delete', onSelect: () => undefined, danger: true }]} /></Inline></Card.Body></Card>
          <Card><Card.Header><Heading level={3} size="lg">Navigation</Heading></Card.Header><Card.Body><Stack><Tabs value={tab} onValueChange={setTab} items={[{ id: 'tokens', label: 'Tokens', content: <Text tone="muted">Themeable CSS variables power Tailwind utilities.</Text> }, { id: 'components', label: 'Components', content: <Text tone="muted">Headless, accessible patterns for dashboards.</Text> }]} /><Pagination page={page} totalPages={4} onPageChange={setPage} /></Stack></Card.Body></Card>
          <Card><Card.Header><Heading level={3} size="lg">Primitives</Heading></Card.Header><Card.Body><Stack gap={3}><Text>Box, Stack, Inline, Grid and Container compose layout.</Text><Divider /><Inline><Icon size={24}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 12h16M12 4v16" strokeWidth="2" /></svg></Icon><Text tone="muted">Icon wrapper normalizes SVG sizing.</Text></Inline><VisuallyHidden>Screen-reader-only text example</VisuallyHidden></Stack></Card.Body></Card>
        </Grid>
      </Section>
    </div>
    <Modal open={modalOpen} onOpenChange={setModalOpen} title="Invite teammate" description="Grant access to this workspace." footer={<Inline justify="end"><Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button><Button variant="primary" onClick={() => setModalOpen(false)}>Send invite</Button></Inline>}><Stack><Input label="Email" type="email" placeholder="name@company.com" /><Select label="Role" options={[{ value: 'admin', label: 'Admin' }, { value: 'member', label: 'Member' }]} /></Stack></Modal>
    <Drawer open={drawerOpen} onOpenChange={setDrawerOpen} title="Account health"><Stack><Text tone="muted">Investigate engagement, support volume, and renewal risk signals.</Text><Progress value={82} /><Alert variant="success">This account is trending positively.</Alert></Stack></Drawer>
    <Toaster toasts={[...toasts, ...(darkHeroToast ? [{ id: 'hero', title: 'Welcome to the system', description: 'Browse components below.' }] : [])]} onDismiss={(id) => { if (id === 'hero') setDarkHeroToast(false); setToasts((items) => items.filter((item) => item.id !== id)); }} />
  </AppShell>;
}

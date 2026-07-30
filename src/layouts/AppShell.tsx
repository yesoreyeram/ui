import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
export function AppShell({ children }: { children: ReactNode }) { return <div className="min-h-screen bg-bg text-text"><div className="flex min-h-screen"><Sidebar /><div className="min-w-0 flex-1"><Topbar /><main className="p-4 lg:p-6">{children}</main></div></div></div>; }

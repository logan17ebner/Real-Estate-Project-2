'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Building2, ChartNoAxesCombined, FileStack, FolderKanban, LayoutDashboard, LineChart, Palette, Settings2, UploadCloud } from 'lucide-react';

const links = [
  { href: '/overview', label: 'Overview', icon: LayoutDashboard },
  { href: '/projects', label: 'Projects', icon: FolderKanban },
  { href: '/projects/new', label: 'Create New Project', icon: Building2 },
  { href: '/market-analysis', label: 'Market Analysis', icon: ChartNoAxesCombined },
  { href: '/financials', label: 'Financials', icon: LineChart },
  { href: '/visual-concepts', label: 'Visual Concepts', icon: Palette },
  { href: '/scenario-comparison', label: 'Scenario Comparison', icon: FileStack },
  { href: '/files', label: 'Files', icon: UploadCloud },
  { href: '/export', label: 'Export', icon: FileStack },
  { href: '/settings', label: 'Settings', icon: Settings2 }
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className='w-72 border-r border-[#ddd5c6] bg-[#f7f4eb] p-5'>
      <div className='mb-8'>
        <p className='text-xs uppercase tracking-[0.18em] text-[#7b7b64]'>Workspace</p>
        <h1 className='mt-2 text-2xl font-semibold text-[#1f2a1f]'>SiteCraft</h1>
      </div>
      <nav className='space-y-1'>
        {links.map((link) => {
          const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors',
                active ? 'bg-accent text-white' : 'text-[#3b4b3d] hover:bg-[#ece6d8]'
              )}
            >
              <Icon className='h-4 w-4' />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

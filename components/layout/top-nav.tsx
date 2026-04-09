import { Bell, Search, UserRound } from 'lucide-react';

export function TopNav() {
  return (
    <header className='flex items-center justify-between border-b border-[#ddd5c6] bg-[#fbf9f3] px-8 py-4'>
      <div className='flex items-center gap-3 rounded-xl border border-[#ddd5c6] bg-white px-3 py-2 text-sm text-[#667463]'>
        <Search className='h-4 w-4' />
        Search projects, comps, or notes
      </div>
      <div className='flex items-center gap-4 text-[#52624f]'>
        <Bell className='h-4 w-4' />
        <div className='flex items-center gap-2 rounded-xl border border-[#ddd5c6] bg-white px-3 py-2'>
          <UserRound className='h-4 w-4' />
          <span className='text-sm font-medium'>Franklin Development Team</span>
        </div>
      </div>
    </header>
  );
}

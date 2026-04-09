import { AppSidebar } from '@/components/navigation/sidebar';
import { TopNav } from '@/components/layout/top-nav';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className='flex min-h-screen'>
      <AppSidebar />
      <div className='flex-1'>
        <TopNav />
        <main className='p-8'>{children}</main>
      </div>
    </div>
  );
}

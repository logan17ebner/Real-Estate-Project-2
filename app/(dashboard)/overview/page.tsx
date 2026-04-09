import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function OverviewPage() {
  return (
    <div className='space-y-4'>
      <h1 className='text-3xl font-semibold'>Development Intelligence Overview</h1>
      <p className='max-w-2xl text-[#546054]'>Create new projects, run concept generation, and ship polished investor-facing presentations in minutes.</p>
      <Link href='/projects/new'><Button>Create New Project</Button></Link>
    </div>
  );
}

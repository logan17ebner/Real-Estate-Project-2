import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function LoginPage() {
  return (
    <main className='flex min-h-screen items-center justify-center bg-[#f3efe5] p-8'>
      <section className='panel w-full max-w-md space-y-4 p-8'>
        <p className='text-xs uppercase tracking-[0.2em] text-[#6d7866]'>SiteCraft Access</p>
        <h1 className='text-3xl font-semibold'>Welcome back</h1>
        <Input placeholder='Work email' />
        <Input type='password' placeholder='Password' />
        <Link href='/overview' className='block'><Button className='w-full'>Enter Workspace</Button></Link>
      </section>
    </main>
  );
}

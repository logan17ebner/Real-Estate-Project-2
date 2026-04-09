import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function MarketingPage() {
  return (
    <main className='min-h-screen bg-gradient-to-b from-[#f8f6ef] to-[#f0eadf] px-8 py-12'>
      <div className='mx-auto max-w-6xl'>
        <p className='text-xs uppercase tracking-[0.2em] text-[#6d7866]'>SiteCraft Platform</p>
        <h1 className='mt-5 max-w-4xl text-5xl font-semibold leading-tight'>Turn rough site inputs into polished early-stage development presentation materials.</h1>
        <p className='mt-5 max-w-2xl text-lg text-[#556254]'>A development intelligence workspace for quickly producing feasible concepts, market framing, and investor-grade outputs.</p>
        <div className='mt-8 flex gap-3'>
          <Link href='/login'><Button size='lg'>Enter Workspace <ArrowRight className='ml-2 h-4 w-4' /></Button></Link>
          <Link href='/projects'><Button size='lg' variant='outline'>View Demo Projects</Button></Link>
        </div>

        <section className='mt-14 grid gap-4 md:grid-cols-3'>
          {['Input Site + Deal', 'Generate Feasible Concept', 'Export OM-Style Deck'].map((s) => (
            <article key={s} className='panel min-h-40'>
              <h3 className='text-xl font-semibold'>{s}</h3>
              <p className='mt-3 text-sm text-[#576355]'>Premium workflow blocks designed for analysts and internal deal teams.</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

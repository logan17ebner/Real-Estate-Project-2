import Image from 'next/image';
import { motion } from 'framer-motion';
import { inspirationImages } from '@/mock/visuals';
import { ProjectRecord } from '@/lib/types';

export function VisualConceptTab({ project }: { project: ProjectRecord }) {
  return (
    <div className='space-y-5'>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className='panel bg-gradient-to-br from-[#fefcf7] to-[#ece4d6] p-6'>
        <h3 className='text-2xl font-semibold'>Conceptual Massing Diagram</h3>
        <p className='mt-2 max-w-3xl text-sm text-[#4f5d50]'>{project.concept.massingIdea}</p>
        <div className='mt-4 grid grid-cols-5 gap-3'>
          {[35, 55, 75, 60, 40].map((h, i) => <div key={i} className='rounded-md bg-accent/80' style={{ height: `${h * 1.5}px` }} />)}
        </div>
      </motion.div>

      <div className='grid gap-4 lg:grid-cols-3'>
        {inspirationImages.map((src, idx) => (
          <div key={src} className='panel overflow-hidden p-0'>
            <div className='relative h-48'>
              <Image src={src} alt='Inspiration' fill className='object-cover' />
            </div>
            <div className='p-4'>
              <h4 className='font-semibold'>Inspiration {idx + 1}</h4>
              <p className='text-sm text-[#5a6659]'>Material warmth, articulated podium, and active edge condition.</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { presentationSections } from '@/mock/presentation';
import { ProjectRecord } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { useProjectStore } from '@/lib/data/store';

export function PresentationTab({ project }: { project: ProjectRecord }) {
  const [title, setTitle] = useState(project.input.projectName);
  const updateTitle = useProjectStore((s) => s.updateProjectTitle);

  return (
    <div className='space-y-4'>
      <div className='panel'>
        <p className='text-xs uppercase tracking-[0.14em] text-[#6d7866]'>Presentation Title</p>
        <Input
          className='mt-2 max-w-xl'
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            updateTitle(project.input.id, e.target.value);
          }}
        />
      </div>
      {presentationSections.map((section, index) => (
        <section key={section} className='panel min-h-40'>
          <p className='text-xs tracking-[0.15em] text-[#6d7866]'>Slide {index + 1}</p>
          <h3 className='mt-2 text-xl font-semibold'>{section}</h3>
          <p className='mt-2 text-sm text-[#556254]'>
            {index === 0 ? project.concept.developmentSummary : project.concept.rationale}
          </p>
        </section>
      ))}
    </div>
  );
}

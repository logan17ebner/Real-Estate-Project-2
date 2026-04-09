'use client';

import { useProjectStore } from '@/lib/data/store';
import { PresentationTab } from '@/components/presentation/presentation-tab';

export default function ProjectPresentationPage({ params }: { params: { id: string } }) {
  const project = useProjectStore((s) => s.projects.find((p) => p.input.id === params.id));

  if (!project) return <p>Project not found.</p>;

  return (
    <div className='space-y-4'>
      <h1 className='text-3xl font-semibold'>Generated Presentation</h1>
      <PresentationTab project={project} />
    </div>
  );
}

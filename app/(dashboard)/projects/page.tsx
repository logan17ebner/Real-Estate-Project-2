'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ProjectCard } from '@/components/projects/project-card';
import { useProjectStore } from '@/lib/data/store';

export default function ProjectsPage() {
  const projects = useProjectStore((s) => s.projects);
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () => projects.filter((p) => p.input.projectName.toLowerCase().includes(query.toLowerCase())),
    [projects, query]
  );

  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <h1 className='text-3xl font-semibold'>Projects</h1>
        <Link href='/projects/new'><Button>Create New Project</Button></Link>
      </div>
      <Input placeholder='Search projects...' value={query} onChange={(e) => setQuery(e.target.value)} className='max-w-sm' />
      <div className='grid gap-4 md:grid-cols-2 xl:grid-cols-3'>
        {filtered.map((project) => <ProjectCard key={project.input.id} project={project} />)}
      </div>
    </div>
  );
}

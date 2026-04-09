'use client';

import { useState } from 'react';
import { useProjectStore } from '@/lib/data/store';
import { Button } from '@/components/ui/button';
import { exportProjectToPdf } from '@/lib/services/exportService';

export default function ExportPage() {
  const project = useProjectStore((s) => s.projects[0]);
  const [status, setStatus] = useState('');

  if (!project) return <p>Create a project to export.</p>;

  return (
    <div className='panel max-w-2xl space-y-4'>
      <h1 className='text-2xl font-semibold'>Export</h1>
      <p className='text-sm text-[#566254]'>Generate a branded PDF presentation and save the project state.</p>
      <Button onClick={async () => setStatus(await exportProjectToPdf(project.input.projectName))}>Export to PDF</Button>
      {status && <p className='text-sm text-[#3f5949]'>{status}</p>}
    </div>
  );
}

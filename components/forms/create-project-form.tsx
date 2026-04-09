'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { UploadDropzone } from '@/components/forms/upload-dropzone';
import { assetTypeOptions } from '@/lib/constants';
import { ProjectInput, UploadedFile } from '@/lib/types';
import { useProjectStore } from '@/lib/data/store';

export function CreateProjectForm() {
  const router = useRouter();
  const addProject = useProjectStore((s) => s.addProject);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [form, setForm] = useState({
    projectName: '',
    address: '',
    neighborhood: '',
    assetType: '',
    siteSizeSqFt: '',
    lotSize: '',
    budgetRange: '',
    timeline: '',
    notesGoals: ''
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: ProjectInput = {
      id: crypto.randomUUID(),
      projectName: form.projectName,
      address: form.address,
      neighborhood: form.neighborhood,
      assetType: form.assetType ? (form.assetType as ProjectInput['assetType']) : undefined,
      siteSizeSqFt: Number(form.siteSizeSqFt),
      lotSize: Number(form.lotSize),
      budgetRange: form.budgetRange,
      timeline: form.timeline || undefined,
      notesGoals: form.notesGoals,
      uploadedFiles,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const record = addProject(payload);
    router.push(`/projects/${record.input.id}?generated=1`);
  };

  const setField = (key: string, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <form onSubmit={onSubmit} className='space-y-6'>
      <div className='panel grid grid-cols-2 gap-4 p-6'>
        <Input required placeholder='Project name' value={form.projectName} onChange={(e) => setField('projectName', e.target.value)} />
        <Input required placeholder='Address' value={form.address} onChange={(e) => setField('address', e.target.value)} />
        <Input required placeholder='Neighborhood' value={form.neighborhood} onChange={(e) => setField('neighborhood', e.target.value)} />
        <select className='h-10 rounded-xl border border-[#d5cebe] bg-white px-3 text-sm' value={form.assetType} onChange={(e) => setField('assetType', e.target.value)}>
          <option value=''>Asset type (optional)</option>
          {assetTypeOptions.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <Input required type='number' placeholder='Site size (sq ft)' value={form.siteSizeSqFt} onChange={(e) => setField('siteSizeSqFt', e.target.value)} />
        <Input required type='number' placeholder='Lot size (acres)' value={form.lotSize} onChange={(e) => setField('lotSize', e.target.value)} />
        <Input required placeholder='Budget range' value={form.budgetRange} onChange={(e) => setField('budgetRange', e.target.value)} />
        <Input placeholder='Timeline (optional)' value={form.timeline} onChange={(e) => setField('timeline', e.target.value)} />
        <div className='col-span-2'>
          <Textarea required placeholder='Notes / goals' rows={4} value={form.notesGoals} onChange={(e) => setField('notesGoals', e.target.value)} />
        </div>
      </div>

      <UploadDropzone files={uploadedFiles} onFiles={setUploadedFiles} />
      <Button size='lg' type='submit'>Generate Concept Workspace</Button>
    </form>
  );
}

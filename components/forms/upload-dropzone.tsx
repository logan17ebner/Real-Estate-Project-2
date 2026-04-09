'use client';

import { UploadCloud } from 'lucide-react';
import { UploadedFile } from '@/lib/types';

export function UploadDropzone({ files, onFiles }: { files: UploadedFile[]; onFiles: (f: UploadedFile[]) => void }) {
  return (
    <div className='rounded-2xl border border-dashed border-[#c9bda8] bg-[#fcfaf5] p-6'>
      <div className='flex items-center gap-3 text-[#51624e]'>
        <UploadCloud className='h-5 w-5' />
        <p className='text-sm'>Drag files here or use quick add for demo.</p>
      </div>
      <button
        type='button'
        className='mt-4 rounded-lg border border-[#c9bda8] px-3 py-1 text-sm'
        onClick={() =>
          onFiles([
            ...files,
            {
              id: crypto.randomUUID(),
              name: `site-survey-${files.length + 1}.pdf`,
              type: 'application/pdf',
              size: 320000
            }
          ])
        }
      >
        Add Mock File
      </button>
      <ul className='mt-4 space-y-1 text-sm text-[#5a6558]'>
        {files.map((f) => (
          <li key={f.id}>• {f.name}</li>
        ))}
      </ul>
    </div>
  );
}

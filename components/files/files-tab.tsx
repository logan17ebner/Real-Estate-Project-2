import { FileText } from 'lucide-react';
import { ProjectRecord } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

export function FilesTab({ project }: { project: ProjectRecord }) {
  return (
    <div className='panel space-y-3'>
      <h3 className='text-lg font-semibold'>Uploaded Files</h3>
      {project.input.uploadedFiles.length === 0 && <p className='text-sm text-[#5b675a]'>No files uploaded yet for this concept.</p>}
      {project.input.uploadedFiles.map((file) => (
        <div key={file.id} className='flex items-center justify-between rounded-xl border border-[#e5dece] bg-white p-3'>
          <div className='flex items-center gap-2 text-sm'>
            <FileText className='h-4 w-4' /> {file.name}
          </div>
          <Badge>Used in analysis</Badge>
        </div>
      ))}
    </div>
  );
}

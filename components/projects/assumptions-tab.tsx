import { ProjectRecord } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

export function AssumptionsTab({ project }: { project: ProjectRecord }) {
  return (
    <div className='panel space-y-3'>
      {project.assumptions.map((a) => (
        <div key={a.id} className='flex items-center justify-between rounded-xl border border-[#e6dece] bg-white p-3'>
          <div>
            <p className='text-sm font-medium'>{a.label}</p>
            <p className='text-sm text-[#556154]'>{a.value}</p>
          </div>
          <div className='flex gap-2'>
            <Badge>{a.sourceType}</Badge>
            <Badge className='bg-[#e7f2ea]'>{a.confidence}</Badge>
          </div>
        </div>
      ))}
    </div>
  );
}

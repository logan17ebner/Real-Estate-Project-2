import Image from 'next/image';
import Link from 'next/link';
import { ProjectRecord } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function ProjectCard({ project }: { project: ProjectRecord }) {
  return (
    <article className='panel overflow-hidden p-0'>
      <div className='relative h-40'>
        <Image src={project.image} alt={project.input.projectName} fill className='object-cover' />
      </div>
      <div className='space-y-3 p-4'>
        <div className='flex items-center justify-between'>
          <h3 className='text-lg font-semibold'>{project.input.projectName}</h3>
          <Badge>{project.concept.recommendedAssetType}</Badge>
        </div>
        <p className='text-sm text-[#556254]'>{project.input.neighborhood} · {project.input.address}</p>
        <Link href={`/projects/${project.input.id}/presentation`}>
          <Button className='w-full'>Open Presentation</Button>
        </Link>
      </div>
    </article>
  );
}

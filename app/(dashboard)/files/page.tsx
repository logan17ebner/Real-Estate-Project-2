'use client';

import { useProjectStore } from '@/lib/data/store';
import { FilesTab } from '@/components/files/files-tab';

export default function FilesPage() {
  const project = useProjectStore((s) => s.projects[0]);
  if (!project) return <p>Create a project to manage files.</p>;
  return <FilesTab project={project} />;
}

'use client';

import { useProjectStore } from '@/lib/data/store';
import { VisualConceptTab } from '@/components/visual-concept/visual-concept-tab';

export default function VisualConceptsPage() {
  const project = useProjectStore((s) => s.projects[0]);
  if (!project) return <p>Create a project to view concept visuals.</p>;
  return <VisualConceptTab project={project} />;
}

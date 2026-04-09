'use client';

import { useProjectStore } from '@/lib/data/store';
import { ScenarioComparisonTab } from '@/components/projects/scenario-comparison-tab';

export default function ScenarioPage() {
  const project = useProjectStore((s) => s.projects[0]);
  if (!project) return <p>Create a project to compare scenarios.</p>;
  return <ScenarioComparisonTab project={project} />;
}

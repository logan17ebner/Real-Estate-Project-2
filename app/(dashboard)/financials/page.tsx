'use client';

import { useProjectStore } from '@/lib/data/store';
import { FinancialsTab } from '@/components/financials/financials-tab';

export default function FinancialsPage() {
  const project = useProjectStore((s) => s.projects[0]);
  if (!project) return <p>Create a project to view financials.</p>;
  return <FinancialsTab project={project} />;
}

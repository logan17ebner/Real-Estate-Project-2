'use client';

import { useProjectStore } from '@/lib/data/store';
import { MarketTab } from '@/components/market/market-tab';

export default function MarketAnalysisPage() {
  const project = useProjectStore((s) => s.projects[0]);
  if (!project) return <p>Create a project to begin analysis.</p>;
  return <MarketTab project={project} />;
}

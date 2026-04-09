'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useProjectStore } from '@/lib/data/store';
import { MarketTab } from '@/components/market/market-tab';
import { FinancialsTab } from '@/components/financials/financials-tab';
import { VisualConceptTab } from '@/components/visual-concept/visual-concept-tab';
import { PresentationTab } from '@/components/presentation/presentation-tab';
import { FilesTab } from '@/components/files/files-tab';
import { ScenarioComparisonTab } from '@/components/projects/scenario-comparison-tab';
import { AssumptionsTab } from '@/components/projects/assumptions-tab';

type TabKey = 'market' | 'financials' | 'visual' | 'presentation' | 'files' | 'scenario' | 'zoning' | 'assumptions';

const tabs: { key: TabKey; label: string }[] = [
  { key: 'market', label: 'Market' },
  { key: 'financials', label: 'Financials' },
  { key: 'visual', label: 'Visual Concept' },
  { key: 'presentation', label: 'Presentation' },
  { key: 'files', label: 'Files' },
  { key: 'scenario', label: 'Scenario Comparison' },
  { key: 'zoning', label: 'Zoning / Site Context' },
  { key: 'assumptions', label: 'Assumptions' }
];

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const search = useSearchParams();
  const tab = (search.get('tab') as TabKey) || 'visual';
  const projects = useProjectStore((s) => s.projects);
  const project = useMemo(() => projects.find((p) => p.input.id === params.id), [projects, params.id]);

  if (!project) return <p>Project not found.</p>;

  const isGenerated = search.get('generated') === '1';

  return (
    <div className='space-y-6'>
      {isGenerated && <div className='panel bg-[#eef5ee] p-4 text-sm text-[#395544]'>Analyzing parcel context and generating recommendation...</div>}
      <section className='panel bg-gradient-to-r from-[#f8f4ea] to-[#efe7da]'>
        <div className='flex items-start justify-between gap-4'>
          <div>
            <p className='text-xs uppercase tracking-[0.2em] text-[#6d7866]'>Recommended Concept</p>
            <h1 className='mt-2 text-3xl font-semibold'>{project.concept.recommendedAssetType} development strategy</h1>
            <p className='mt-3 max-w-4xl text-[#526051]'>{project.concept.whyItFits}</p>
            <p className='mt-2 text-sm text-[#5a6658]'><strong>Target profile:</strong> {project.concept.targetProfile}</p>
            <p className='text-sm text-[#5a6658]'><strong>Market opportunity:</strong> {project.concept.marketOpportunity}</p>
          </div>
          <Link href={`/projects/${project.input.id}/presentation`}><Button>Open Full Presentation</Button></Link>
        </div>
      </section>

      <div className='flex flex-wrap gap-2'>
        {tabs.map((t) => (
          <Link key={t.key} href={`/projects/${params.id}?tab=${t.key}`}><Badge className={tab === t.key ? 'bg-accent text-white' : ''}>{t.label}</Badge></Link>
        ))}
      </div>

      {tab === 'market' && <MarketTab project={project} />}
      {tab === 'financials' && <FinancialsTab project={project} />}
      {tab === 'visual' && <VisualConceptTab project={project} />}
      {tab === 'presentation' && <PresentationTab project={project} />}
      {tab === 'files' && <FilesTab project={project} />}
      {tab === 'scenario' && <ScenarioComparisonTab project={project} />}
      {tab === 'zoning' && <div className='panel'>{project.market.zoningContext}</div>}
      {tab === 'assumptions' && <AssumptionsTab project={project} />}
    </div>
  );
}

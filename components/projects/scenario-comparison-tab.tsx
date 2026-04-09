import { ProjectRecord } from '@/lib/types';
import { formatCurrency, formatPercent } from '@/lib/formatters';

export function ScenarioComparisonTab({ project }: { project: ProjectRecord }) {
  return (
    <div className='grid gap-4 md:grid-cols-3'>
      {project.financials.scenarios.map((s) => (
        <article key={s.id} className='panel'>
          <h4 className='text-lg font-semibold'>{s.name}</h4>
          <ul className='mt-3 space-y-2 text-sm text-[#4f5d50]'>
            <li>NOI: {formatCurrency(s.projectedNOI)}</li>
            <li>Exit: {formatCurrency(s.exitValue)}</li>
            <li>IRR: {formatPercent(s.irr)}</li>
            <li>EMx: {s.equityMultiple.toFixed(2)}x</li>
          </ul>
        </article>
      ))}
    </div>
  );
}

import { ProjectRecord } from '@/lib/types';
import { formatCurrency, formatPercent } from '@/lib/formatters';
import { MetricCard } from '@/components/shared/metric-card';
import { Table, TD, TH } from '@/components/ui/table';

export function FinancialsTab({ project }: { project: ProjectRecord }) {
  return (
    <div className='space-y-5'>
      <div className='grid gap-4 md:grid-cols-4'>
        <MetricCard label='Projected NOI' value={formatCurrency(project.financials.projectedNOI)} />
        <MetricCard label='Exit Value' value={formatCurrency(project.financials.exitValue)} />
        <MetricCard label='IRR' value={formatPercent(project.financials.irr)} />
        <MetricCard label='Equity Multiple' value={`${project.financials.equityMultiple}x`} />
      </div>
      <div className='grid gap-4 lg:grid-cols-2'>
        <Table>
          <thead><tr><TH>Development Cost Summary</TH><TH>Value</TH></tr></thead>
          <tbody>{project.financials.developmentCostSummary.map((i) => <tr key={i.label}><TD>{i.label}</TD><TD>{typeof i.value === 'number' ? formatCurrency(i.value) : i.value}</TD></tr>)}</tbody>
        </Table>
        <Table>
          <thead><tr><TH>Sources & Uses</TH><TH>Value</TH></tr></thead>
          <tbody>{project.financials.sourcesAndUses.map((i) => <tr key={i.label}><TD>{i.label}</TD><TD>{typeof i.value === 'number' ? formatCurrency(i.value) : i.value}</TD></tr>)}</tbody>
        </Table>
      </div>
    </div>
  );
}

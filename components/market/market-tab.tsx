import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { ProjectRecord } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function MarketTab({ project }: { project: ProjectRecord }) {
  const trendData = [
    { name: 'Rent', value: project.market.medianRent ?? 0 },
    { name: 'Sales', value: project.market.avgSalePrice ?? 0 },
    { name: 'Walk', value: project.market.walkability ?? 0 }
  ];

  return (
    <div className='grid gap-4 lg:grid-cols-3'>
      <Card className='lg:col-span-2'>
        <h3 className='text-lg font-semibold'>Submarket Snapshot</h3>
        <p className='mt-2 text-sm text-[#4f5d50]'>{project.market.employmentTrend}</p>
        <div className='mt-4 h-56'>
          <ResponsiveContainer width='100%' height='100%'>
            <BarChart data={trendData}>
              <XAxis dataKey='name' />
              <YAxis />
              <Bar dataKey='value' fill='#315f4d' radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <Card>
        <h3 className='text-lg font-semibold'>Anchors & Drivers</h3>
        <div className='mt-3 flex flex-wrap gap-2'>
          {project.market.anchors.map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
        </div>
      </Card>
      <Card className='lg:col-span-2'>
        <h3 className='text-lg font-semibold'>Development Pipeline</h3>
        <div className='mt-3 space-y-2'>
          {project.market.pipelineProjects.map((p) => (
            <div key={p.name} className='rounded-xl border border-[#e3dccf] bg-white p-3 text-sm'>
              <p className='font-medium'>{p.name}</p>
              <p className='text-[#566054]'>{p.type} · {p.status} · {p.unitsOrSqFt}</p>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <h3 className='text-lg font-semibold'>Zoning Context</h3>
        <p className='mt-2 text-sm text-[#4f5d50]'>{project.market.zoningContext}</p>
      </Card>
    </div>
  );
}

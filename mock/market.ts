import { MarketSnapshot } from '@/lib/types';

export const marketByNeighborhood: Record<string, MarketSnapshot> = {
  'University City': {
    neighborhood: 'University City',
    medianRent: 3.45,
    avgSalePrice: 420,
    populationGrowth: 2.9,
    incomeLevel: 92000,
    employmentTrend: 'Positive with life-science and institutional expansion',
    walkability: 92,
    anchors: ['CHOP', 'University of Pennsylvania', 'Drexel University', '30th Street Station'],
    demandDrivers: ['Life science job growth', 'Graduate student demand', 'Transit-rich commute access'],
    pipelineProjects: [
      { name: 'Schuylkill Yards West Tower', type: 'Mixed-use', status: 'Under Construction', unitsOrSqFt: '1.2M SF' },
      { name: 'uCity Square Block 5', type: 'Lab / Office', status: 'Planned', unitsOrSqFt: '425K SF' }
    ],
    comps: [
      { id: 'c1', name: 'The Left Bank', type: 'Multifamily', address: '3131 Walnut St', neighborhood: 'University City', metric: '$3.62/SF avg rent', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800' },
      { id: 'c2', name: 'Bullet Space Labs', type: 'Lab Office', address: '3675 Market St', neighborhood: 'University City', metric: '$54/SF NNN asking', image: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?w=800' }
    ],
    zoningContext: 'CMX-4 and RMX-3 corridors support mixed-use density with design controls near institutional edges.'
  },
  'Center City': {
    neighborhood: 'Center City',
    medianRent: 3.8,
    avgSalePrice: 510,
    populationGrowth: 1.8,
    incomeLevel: 108000,
    employmentTrend: 'Steady office normalization with hospitality rebound',
    walkability: 96,
    anchors: ['City Hall', 'Comcast Campus', 'Jefferson Health', 'Rittenhouse Square'],
    demandDrivers: ['Transit core', 'Professional services concentration', 'Leisure and hospitality growth'],
    pipelineProjects: [
      { name: 'East Market Phase III', type: 'Mixed-use', status: 'Planned', unitsOrSqFt: '385 Units' },
      { name: 'Market East Tower', type: 'Office', status: 'Entitled', unitsOrSqFt: '760K SF' }
    ],
    comps: [
      { id: 'c3', name: 'Arthaus Residences', type: 'Luxury Multifamily', address: '301 S Broad St', neighborhood: 'Center City', metric: '$4.12/SF avg rent', image: 'https://images.unsplash.com/photo-1472224371017-08207f84aaae?w=800' }
    ],
    zoningContext: 'CMX-5 districts allow high FAR with active ground-floor use and streetscape requirements.'
  }
};

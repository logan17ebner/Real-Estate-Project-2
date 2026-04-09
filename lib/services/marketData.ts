import { marketByNeighborhood } from '@/mock/market';
import { MarketSnapshot } from '@/lib/types';

export const getMarketSnapshot = (neighborhood: string): MarketSnapshot => {
  return (
    marketByNeighborhood[neighborhood] ?? {
      neighborhood,
      medianRent: 3.1,
      avgSalePrice: 340,
      populationGrowth: 1.4,
      incomeLevel: 76000,
      employmentTrend: 'Stable expansion across education and healthcare',
      walkability: 83,
      anchors: ['Regional Hospital', 'Transit Node', 'Neighborhood Main Street'],
      demandDrivers: ['Infill housing demand', 'Transit adjacency', 'Limited new supply'],
      pipelineProjects: [],
      comps: [],
      zoningContext: 'Primarily medium-density mixed residential with commercial overlays.'
    }
  );
};

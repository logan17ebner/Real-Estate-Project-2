import { baseFinancialModel } from '@/mock/financials';
import { FinancialModel, MarketSnapshot, ProjectInput } from '@/lib/types';

export const buildFinancialModel = (
  input: ProjectInput,
  market: MarketSnapshot
): FinancialModel => {
  const scale = Math.max(0.8, Math.min(1.4, input.siteSizeSqFt / 90000));
  const growthAdj = 1 + ((market.populationGrowth ?? 1.5) - 1.5) * 0.04;

  return {
    ...baseFinancialModel,
    projectedNOI: Math.round(baseFinancialModel.projectedNOI * scale * growthAdj),
    exitValue: Math.round(baseFinancialModel.exitValue * scale * growthAdj),
    irr: Number((baseFinancialModel.irr + (growthAdj - 1) * 10).toFixed(1)),
    equityMultiple: Number((baseFinancialModel.equityMultiple * growthAdj).toFixed(2)),
    yieldOnCost: Number((baseFinancialModel.yieldOnCost * growthAdj).toFixed(1))
  };
};

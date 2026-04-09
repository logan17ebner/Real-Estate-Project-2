import { FinancialModel } from '@/lib/types';

export const baseFinancialModel: FinancialModel = {
  developmentCostSummary: [
    { label: 'Land Basis', value: 6200000 },
    { label: 'Hard Costs', value: 28500000 },
    { label: 'Soft Costs', value: 7400000 },
    { label: 'Contingency', value: 1900000 }
  ],
  sourcesAndUses: [
    { label: 'Senior Debt (62%)', value: 27300000 },
    { label: 'Developer Equity (28%)', value: 12300000 },
    { label: 'LP Equity (10%)', value: 4400000 }
  ],
  projectedNOI: 4350000,
  exitValue: 77500000,
  capRate: 5.6,
  irr: 17.8,
  equityMultiple: 2.05,
  yieldOnCost: 7.4,
  debtAssumptions: [
    { label: 'Interest Rate', value: '6.45% floating to fixed' },
    { label: 'LTV', value: '62%' },
    { label: 'Amortization', value: '30 years' }
  ],
  stabilizedReturnMetrics: [
    { label: 'DSCR', value: '1.44x' },
    { label: 'Cash-on-Cash', value: '9.1%' },
    { label: 'Breakeven Occupancy', value: '84%' }
  ],
  scenarios: [
    { id: 's1', name: 'Base Case', projectedNOI: 4350000, exitValue: 77500000, irr: 17.8, equityMultiple: 2.05 },
    { id: 's2', name: 'Upside Case', projectedNOI: 4710000, exitValue: 83200000, irr: 20.5, equityMultiple: 2.32 },
    { id: 's3', name: 'Conservative Case', projectedNOI: 3980000, exitValue: 73100000, irr: 14.3, equityMultiple: 1.84 }
  ]
};

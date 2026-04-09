export type AssetType =
  | 'multifamily'
  | 'office'
  | 'industrial'
  | 'retail'
  | 'mixed-use'
  | 'hotel';

export type UploadedFile = {
  id: string;
  name: string;
  type: string;
  size?: number;
  url?: string;
};

export type ProjectInput = {
  id: string;
  projectName: string;
  address: string;
  neighborhood: string;
  assetType?: AssetType;
  siteSizeSqFt: number;
  lotSize: number;
  budgetRange: string;
  timeline?: string;
  notesGoals: string;
  uploadedFiles: UploadedFile[];
  createdAt: string;
  updatedAt: string;
};

export type RecommendedConcept = {
  recommendedAssetType: AssetType;
  rationale: string;
  targetProfile: string;
  marketOpportunity: string;
  positioningBranding: string;
  developmentSummary: string;
  massingIdea: string;
  investmentHighlights: string[];
  risks: string[];
  whyItFits: string;
  phasedAlternatives: string[];
};

export type PipelineProject = {
  name: string;
  type: string;
  status: string;
  unitsOrSqFt: string;
};

export type Comp = {
  id: string;
  name: string;
  type: string;
  address: string;
  neighborhood: string;
  metric: string;
  image?: string;
};

export type MarketSnapshot = {
  neighborhood: string;
  medianRent?: number;
  avgSalePrice?: number;
  populationGrowth?: number;
  incomeLevel?: number;
  employmentTrend?: string;
  walkability?: number;
  anchors: string[];
  demandDrivers: string[];
  pipelineProjects: PipelineProject[];
  comps: Comp[];
  zoningContext: string;
};

export type FinancialLineItem = {
  label: string;
  value: number | string;
};

export type Scenario = {
  id: string;
  name: string;
  projectedNOI: number;
  exitValue: number;
  irr: number;
  equityMultiple: number;
};

export type FinancialModel = {
  developmentCostSummary: FinancialLineItem[];
  sourcesAndUses: FinancialLineItem[];
  projectedNOI: number;
  exitValue: number;
  capRate: number;
  irr: number;
  equityMultiple: number;
  yieldOnCost: number;
  debtAssumptions: FinancialLineItem[];
  stabilizedReturnMetrics: FinancialLineItem[];
  scenarios: Scenario[];
};

export type Assumption = {
  id: string;
  label: string;
  value: string;
  confidence: 'high' | 'medium' | 'low';
  sourceType: 'user-input' | 'market-default' | 'inferred' | 'uploaded-file';
};

export type ProjectRecord = {
  input: ProjectInput;
  concept: RecommendedConcept;
  market: MarketSnapshot;
  financials: FinancialModel;
  assumptions: Assumption[];
  image: string;
};

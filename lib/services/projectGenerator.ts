import { AssetType, MarketSnapshot, ProjectInput, RecommendedConcept } from '@/lib/types';

const scoreAssetType = (input: ProjectInput, market: MarketSnapshot): AssetType => {
  if (input.assetType) return input.assetType;

  const notes = input.notesGoals.toLowerCase();
  if (market.walkability && market.walkability > 90 && input.siteSizeSqFt > 60000) return 'mixed-use';
  if (notes.includes('lab') || notes.includes('office')) return 'office';
  if (notes.includes('hotel') || market.anchors.some((a) => a.toLowerCase().includes('station'))) return 'hotel';
  if (input.siteSizeSqFt > 120000) return 'multifamily';
  return 'mixed-use';
};

export const generateProjectConcept = (
  input: ProjectInput,
  market: MarketSnapshot
): RecommendedConcept => {
  const recommendedAssetType = scoreAssetType(input, market);

  return {
    recommendedAssetType,
    rationale: `${market.neighborhood} fundamentals indicate durable demand, and the ${input.siteSizeSqFt.toLocaleString()} SF site supports a phased ${recommendedAssetType} concept without overreaching predevelopment risk.`,
    targetProfile:
      recommendedAssetType === 'office'
        ? 'Growth-stage life science and innovation tenants seeking transit-proximate trophy space'
        : 'Urban professionals, graduate students, and neighborhood-serving retailers',
    marketOpportunity: `Population growth (${market.populationGrowth}%) and walkability (${market.walkability}) support attainable lease-up and premium positioning.`,
    positioningBranding: 'A civic-forward, transit-connected district address with curated ground-floor activation.',
    developmentSummary: 'A residential-led podium strategy with flexible ground-floor tenancy and rooftop amenity programming.',
    massingIdea: 'Stepped massing to preserve light along street frontage while creating a signature corner tower element.',
    investmentHighlights: [
      'Institutional demand drivers within a 10-minute walk',
      'Diversified income stream with residential + retail tenancy',
      'Clear entitlement path with manageable zoning overlays'
    ],
    risks: ['Construction cost volatility', 'Potential entitlement timing drag', 'Competitive deliveries in Year 2-3'],
    whyItFits: 'Balances density, market depth, and neighborhood character for a credible first-phase execution plan.',
    phasedAlternatives: [
      'Phase 1: Multifamily + retail podium',
      'Phase 2: Boutique office / lab wing',
      'Alternative: Hospitality microtower fronting transit axis'
    ]
  };
};

import { ProjectRecord } from '@/lib/types';
import { buildFinancialModel } from '@/lib/services/financialModel';
import { generateProjectConcept } from '@/lib/services/projectGenerator';
import { getMarketSnapshot } from '@/lib/services/marketData';

const seedInput = {
  id: 'seed-u-city',
  projectName: 'Civic Yard Residences',
  address: '3101 Market Street, Philadelphia, PA',
  neighborhood: 'University City',
  assetType: 'mixed-use' as const,
  siteSizeSqFt: 98000,
  lotSize: 2.25,
  budgetRange: '$35M - $55M',
  timeline: 'Q1 2027 Groundbreaking',
  notesGoals: 'Create a mixed-income residential-led project with active retail frontage and strong institutional tenant demand.',
  uploadedFiles: [],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};

const market = getMarketSnapshot(seedInput.neighborhood);

export const seededProjects: ProjectRecord[] = [
  {
    input: seedInput,
    concept: generateProjectConcept(seedInput, market),
    market,
    financials: buildFinancialModel(seedInput, market),
    assumptions: [
      { id: 'a1', label: 'Absorption pace', value: '23 units/month at stabilization', confidence: 'medium', sourceType: 'market-default' },
      { id: 'a2', label: 'Ground floor retail mix', value: 'Neighborhood-serving food and wellness', confidence: 'high', sourceType: 'inferred' }
    ],
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400'
  }
];

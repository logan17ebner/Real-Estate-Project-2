'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { seededProjects } from '@/mock/projects';
import { ProjectInput, ProjectRecord } from '@/lib/types';
import { getMarketSnapshot } from '@/lib/services/marketData';
import { generateProjectConcept } from '@/lib/services/projectGenerator';
import { buildFinancialModel } from '@/lib/services/financialModel';

type Store = {
  projects: ProjectRecord[];
  addProject: (input: ProjectInput) => ProjectRecord;
  updateProjectTitle: (id: string, title: string) => void;
};

export const useProjectStore = create<Store>()(
  persist(
    (set, get) => ({
      projects: seededProjects,
      addProject: (input) => {
        const market = getMarketSnapshot(input.neighborhood);
        const concept = generateProjectConcept(input, market);
        const financials = buildFinancialModel(input, market);
        const record: ProjectRecord = {
          input,
          concept,
          market,
          financials,
          assumptions: [
            { id: crypto.randomUUID(), label: 'Neighborhood growth baseline', value: `${market.populationGrowth}% YoY`, confidence: 'medium', sourceType: 'market-default' },
            { id: crypto.randomUUID(), label: 'Concept recommendation', value: concept.recommendedAssetType, confidence: 'medium', sourceType: 'inferred' },
            { id: crypto.randomUUID(), label: 'Budget signal', value: input.budgetRange, confidence: 'high', sourceType: 'user-input' }
          ],
          image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?w=1400'
        };

        set({ projects: [record, ...get().projects] });
        return record;
      },
      updateProjectTitle: (id, title) => {
        set({
          projects: get().projects.map((p) =>
            p.input.id === id
              ? { ...p, input: { ...p.input, projectName: title, updatedAt: new Date().toISOString() } }
              : p
          )
        });
      }
    }),
    { name: 'sitecraft-projects-v1' }
  )
);

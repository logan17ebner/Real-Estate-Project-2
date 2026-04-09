export const getZoningRiskLevel = (zoningContext: string) => {
  if (zoningContext.toLowerCase().includes('design controls')) return 'medium';
  if (zoningContext.toLowerCase().includes('high far')) return 'low';
  return 'medium';
};

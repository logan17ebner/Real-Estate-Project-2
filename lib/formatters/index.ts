export const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);

export const formatPercent = (value: number) => `${value.toFixed(1)}%`;

export const toTitleCase = (value: string) =>
  value.replace(/\b\w/g, (c) => c.toUpperCase());

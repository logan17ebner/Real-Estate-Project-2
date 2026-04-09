export const exportProjectToPdf = async (projectName: string) => {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return `Export for ${projectName} queued. In production, this would call a PDF rendering service.`;
};

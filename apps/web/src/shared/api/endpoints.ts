export const endpoints = {
  health: "/health",
  documents: "/documents",
  initializeDocument: "/documents/initialize",
  documentById: (id: string) => `/documents/${id}`,
  documentTitle: (id: string) => `/documents/${id}/title`,
} as const;

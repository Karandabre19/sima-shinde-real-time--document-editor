import type { Document } from "@repo/types/document";
import { endpoints } from "@/shared/api/endpoints";
import { http } from "@/shared/lib/http";

export type ApiResponse<TData> = {
  success: boolean;
  data: TData;
};

export type CreateDocumentRequest = Pick<Document, "title" | "ownerId">;

export type InitializeDocumentRequest = Pick<Document, "title"> & {
  username: string;
};

export type UpdateDocumentTitleRequest = Pick<Document, "title">;

export const documentApi = {
  createDocument: (body: CreateDocumentRequest) =>
    http.post<ApiResponse<Document>, CreateDocumentRequest>(
      endpoints.documents,
      body,
    ),

  initializeDocument: (body: InitializeDocumentRequest) =>
    http.post<ApiResponse<Document>, InitializeDocumentRequest>(
      endpoints.initializeDocument,
      body,
    ),

  getDocumentById: (documentId: string) =>
    http.get<ApiResponse<Document>>(endpoints.documentById(documentId)),

  updateDocumentTitle: (documentId: string, body: UpdateDocumentTitleRequest) =>
    http.patch<ApiResponse<Document>, UpdateDocumentTitleRequest>(
      endpoints.documentTitle(documentId),
      body,
    ),

  getDocuments: () => http.get<ApiResponse<Document[]>>(endpoints.documents),
};

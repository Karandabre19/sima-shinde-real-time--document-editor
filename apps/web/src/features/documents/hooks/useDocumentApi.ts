"use client";

import type { Document } from "@repo/types/document";
import { useCallback } from "react";
import type {
  ApiResponse,
  CreateDocumentRequest,
  InitializeDocumentRequest,
  UpdateDocumentTitleRequest,
} from "../api/document.api";
import { documentApi } from "../api/document.api";

export const useDocumentApi = () => {
  const createDocument = useCallback(
    (body: CreateDocumentRequest): Promise<ApiResponse<Document>> => {
      return documentApi.createDocument(body);
    },
    [],
  );

  const initializeDocument = useCallback(
    (body: InitializeDocumentRequest): Promise<ApiResponse<Document>> => {
      return documentApi.initializeDocument(body);
    },
    [],
  );

  const getDocumentById = useCallback(
    (documentId: string): Promise<ApiResponse<Document>> => {
      return documentApi.getDocumentById(documentId);
    },
    [],
  );

  const getDocuments = useCallback((): Promise<ApiResponse<Document[]>> => {
    return documentApi.getDocuments();
  }, []);

  const updateDocumentTitle = useCallback(
    (
      documentId: string,
      body: UpdateDocumentTitleRequest,
    ): Promise<ApiResponse<Document>> => {
      return documentApi.updateDocumentTitle(documentId, body);
    },
    [],
  );

  return {
    createDocument,
    initializeDocument,
    getDocumentById,
    getDocuments,
    updateDocumentTitle,
  };
};

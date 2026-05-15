import { z } from "zod";

export const createDocumentSchema = z.object({
  body: z.object({
    title: z
      .string({
        error: "Title is required",
      })
      .min(1, "Title must be at least 1 character")
      .max(100, "Title must be at most 100 characters"),
    ownerId: z.string({
      error: "Owner id is required",
    }),
  }),
});

export const initializeDocumentSchema = z.object({
  body: z.object({
    title: z
      .string({
        error: "Title is required",
      })
      .min(1, "Title must be at least 1 character")
      .max(100, "Title must be at most 100 characters"),
    username: z
      .string({
        error: "Username is required",
      })
      .min(1, "Username is required")
      .max(50, "Username must be at most 50 characters"),
  }),
});

export const updateDocumentSchema = z.object({
  body: z.object({
    documentId: z.string({
      error: "Document id is required",
    }),
    content: z.string({
      error: "Content is required",
    }),
    username: z.string({
      error: "Username is required",
    }),
  }),
});

export const updateDocumentTitleSchema = z.object({
  params: z.object({
    id: z
      .string({
        error: "Document id is required",
      })
      .min(1, "Document id is required"),
  }),
  body: z.object({
    title: z
      .string({
        error: "Title is required",
      })
      .min(1, "Title must be at least 1 character")
      .max(100, "Title must be at most 100 characters"),
  }),
});

export const documentParamsSchema = z.object({
  params: z.object({
    id: z
      .string({
        error: "Document id is required",
      })
      .min(1, "Document id is required"),
  }),
});

export type CreateDocumentInput = z.infer<
  typeof createDocumentSchema
>["body"];
export type InitializeDocumentInput = z.infer<
  typeof initializeDocumentSchema
>["body"];
export type UpdateDocumentInput = z.infer<
  typeof updateDocumentSchema
>["body"];
export type UpdateDocumentTitleInput = z.infer<
  typeof updateDocumentTitleSchema
>["body"];
export type DocumentParams = z.infer<typeof documentParamsSchema>["params"];

import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import type { ZodError } from "zod";
import {
  createDocument,
  getDocumentById,
  getDocuments,
  initializeDocument,
  updateDocumentTitle,
} from "../services/document.service";
import {
  createDocumentSchema,
  documentParamsSchema,
  initializeDocumentSchema,
  updateDocumentTitleSchema,
  type CreateDocumentInput,
  type DocumentParams,
  type InitializeDocumentInput,
  type UpdateDocumentTitleInput,
} from "../validators/document.validator";

const formatValidationErrors = (error: ZodError) => {
  return error.issues.map((issue) => ({
    field: issue.path.join("."),
    message: issue.message,
  }));
};

export const documentRoutes = async (
  fastify: FastifyInstance,
): Promise<void> => {
  fastify.post(
    "/documents",
    async (
      request: FastifyRequest<{ Body: CreateDocumentInput }>,
      reply: FastifyReply,
    ) => {
      try {
        const validationResult = createDocumentSchema.safeParse({
          body: request.body,
        });

        if (!validationResult.success) {
          return reply.code(400).send({
            success: false,
            message: "Invalid document payload",
            errors: formatValidationErrors(validationResult.error),
          });
        }

        const document = await createDocument(validationResult.data.body);

        return reply.code(201).send({
          success: true,
          data: document,
        });
      } catch (error) {
        request.log.error({ err: error }, "Failed to create document");

        return reply.code(500).send({
          success: false,
          message: "Failed to create document",
        });
      }
    },
  );

  fastify.post(
    "/documents/initialize",
    async (
      request: FastifyRequest<{ Body: InitializeDocumentInput }>,
      reply: FastifyReply,
    ) => {
      try {
        const validationResult = initializeDocumentSchema.safeParse({
          body: request.body,
        });

        if (!validationResult.success) {
          return reply.code(400).send({
            success: false,
            message: "Invalid document initialization payload",
            errors: formatValidationErrors(validationResult.error),
          });
        }

        const document = await initializeDocument(validationResult.data.body);

        return reply.code(201).send({
          success: true,
          data: document,
        });
      } catch (error) {
        request.log.error({ err: error }, "Failed to initialize document");

        return reply.code(500).send({
          success: false,
          message: "Failed to initialize document",
        });
      }
    },
  );

  fastify.get(
    "/documents/:id",
    async (
      request: FastifyRequest<{ Params: DocumentParams }>,
      reply: FastifyReply,
    ) => {
      try {
        const validationResult = documentParamsSchema.safeParse({
          params: request.params,
        });

        if (!validationResult.success) {
          return reply.code(400).send({
            success: false,
            message: "Invalid document params",
            errors: formatValidationErrors(validationResult.error),
          });
        }

        const document = await getDocumentById(validationResult.data.params.id);

        if (!document) {
          return reply.code(404).send({
            success: false,
            message: "Document not found",
          });
        }

        return reply.code(200).send({
          success: true,
          data: document,
        });
      } catch (error) {
        request.log.error({ err: error }, "Failed to fetch document");

        return reply.code(500).send({
          success: false,
          message: "Failed to fetch document",
        });
      }
    },
  );

  fastify.patch(
    "/documents/:id/title",
    async (
      request: FastifyRequest<{
        Params: DocumentParams;
        Body: UpdateDocumentTitleInput;
      }>,
      reply: FastifyReply,
    ) => {
      try {
        const validationResult = updateDocumentTitleSchema.safeParse({
          params: request.params,
          body: request.body,
        });

        if (!validationResult.success) {
          return reply.code(400).send({
            success: false,
            message: "Invalid document title payload",
            errors: formatValidationErrors(validationResult.error),
          });
        }

        const document = await updateDocumentTitle(
          validationResult.data.params.id,
          validationResult.data.body.title,
        );

        return reply.code(200).send({
          success: true,
          data: document,
        });
      } catch (error) {
        request.log.error({ err: error }, "Failed to update document title");

        return reply.code(500).send({
          success: false,
          message: "Failed to update document title",
        });
      }
    },
  );

  fastify.get("/documents", async (request, reply) => {
    try {
      const documents = await getDocuments();

      return reply.code(200).send({
        success: true,
        data: documents,
      });
    } catch (error) {
      request.log.error({ err: error }, "Failed to fetch documents");

      return reply.code(500).send({
        success: false,
        message: "Failed to fetch documents",
      });
    }
  });
};

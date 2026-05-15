import { prisma } from "../prisma/client";

type CreateDocumentInput = {
  title: string;
  ownerId: string;
};

type InitializeDocumentInput = {
  title: string;
  username: string;
};

export const createDocument = async ({ title, ownerId }: CreateDocumentInput) => {
  return prisma.document.create({
    data: {
      title,
      content: "",
      ownerId,
    },
  });
};

export const initializeDocument = async ({
  title,
  username,
}: InitializeDocumentInput) => {
  return prisma.$transaction(async (transaction) => {
    const owner = await transaction.user.upsert({
      where: {
        username,
      },
      update: {},
      create: {
        username,
      },
    });

    return transaction.document.create({
      data: {
        title,
        content: "",
        ownerId: owner.id,
      },
    });
  });
};

export const getDocumentById = async (documentId: string) => {
  return prisma.document.findUnique({
    where: {
      id: documentId,
    },
  });
};

export const getDocuments = async () => {
  return prisma.document.findMany({
    orderBy: {
      updatedAt: "desc",
    },
  });
};

export const updateDocumentContent = async (
  documentId: string,
  content: string,
) => {
  return prisma.document.update({
    where: {
      id: documentId,
    },
    data: {
      content,
    },
  });
};

export const updateDocumentTitle = async (documentId: string, title: string) => {
  return prisma.document.update({
    where: {
      id: documentId,
    },
    data: {
      title,
    },
  });
};

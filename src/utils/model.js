import prisma from "./database.js";

export const getModleDetails = async ({ uuid }) => {
  if (!uuid) throw new Error("Invalid parameter model id required");
  return await prisma.model.findUnique({
    where: { uuid },
    select: {
      uuid: true,
      name: true,
      data: true,
      status: true,
      createdAt: true,
      updatedAt: true,
      resources: {
        select: {
          uuid: true,
          data: true,
          createdAt: true,
          updatedAt: true,
        },
      },
      stage: {
        select: {
          order: true,
          name: true,
        },
      },
    },
  });
};

export const getAllModelList = async ({ userUUID, groupId }) => {
  return await prisma.model.findMany({
    where: {
      modelAllocation: {
        some: {
          OR: [{ userId: userUUID }, { groupId: groupId }],
        },
      },
    },
    select: {
      uuid: true,
      name: true,
      status: true,
      createdAt: true,
      updatedAt: true,
      data: true,
    },
  });
};

export const getAllBaseModelList = async () => {
  return await prisma.baseModel.findMany({
    select: {
      uuid: true,
      name: true,
      active: true,
      createdAt: true,
      updatedAt: true,
      data: true,
    },
  });
};

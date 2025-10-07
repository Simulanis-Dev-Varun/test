import prisma from "../utils/database.js";

export const createNewModel = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const { userUUID } = req;
    const isBaseModelExist = await prisma.baseModel.findFirst({ where: { uuid: id } });
    if (!isBaseModelExist) throw new Error("Invalid Parameters: base model does not exist");

    const model = await prisma.model.create({
      data: {
        name: name || "",
        baseModel: { connect: { id: isBaseModelExist.id } },
        stage: { connect: { id: 1 } },
        modelAllocation: {
          create: { userId: userUUID, type: "OWNER" },
        },
      },
    });

    return res.status(200).json({ status: true, data: model });
  } catch (error) {
    return res.status(422).json({ status: false, message: error.message });
  }
};

export const updateModel = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const model = await prisma.model.findFirst({ where: { uuid: id } });
    if (!model) throw new Error("Invalid Parameters: model does not exist");

    const updatedModel = await prisma.model.update({
      where: { uuid: id },
      data: {
        name: name || "",
      },
    });

    return res.status(200).json({ status: true, data: updatedModel });
  } catch (error) {
    return res.status(422).json({ status: false, message: error.message });
  }
};

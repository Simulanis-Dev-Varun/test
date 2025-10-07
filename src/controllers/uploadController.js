import { uploadModelImage } from "../utils/upload.js";
import prisma from "../utils/database.js";

export const uploadModelResource = async (req, res) => {
  try {
    const { uuid } = req.params;
    if (!uuid) throw new Error("Invalid parameter uuid required");

    const isModelExist = await prisma.model.findFirst({ where: { uuid } });
    if (!isModelExist) throw new Error("Model not found");

    if (!req.files || req.files.length === 0) {
      throw new Error("No files uploaded");
    }

    const uploadedFiles = [];
    const batchSize = 10;
    for (let i = 0; i < req.files.length; i += batchSize) {
      const batch = req.files.slice(i, i + batchSize);
      const results = await Promise.all(batch.map((file) => uploadModelImage({ file, folder: req.folder })));
      uploadedFiles.push(...results);
    }

    const resourceData = uploadedFiles.map((file) => ({
      type: "IMAGE", 
      modelId: isModelExist.id,
      data: file, 
    }));

    await prisma.resource.createMany({
      data: resourceData,
    });

    return res.json({
      status: true,
      message: "Files uploaded successfully",
      data: uploadedFiles,
    });
  } catch (error) {
    console.log(error);
    return res.status(422).json({ status: false, message: error.message });
  }
};

import multer from "multer";
import ENV from "../../env.js";
import { v4 as uuid } from "uuid";
import { Readable } from "stream";
import { BlobServiceClient, StorageSharedKeyCredential, newPipeline } from "@azure/storage-blob";

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

export const getBlobContainerClient = (blobName) => {
  const AZURE_STORAGE_ACCOUNT = ENV.AZURE_STORAGE_ACCOUNT;
  const AZURE_STORAGE_ACCESS_KEY = ENV.AZURE_STORAGE_ACCESS_KEY;
  const CONTAINER_NAME = ENV.CONTAINER_NAME;
  const sharedKeyCredential = new StorageSharedKeyCredential(AZURE_STORAGE_ACCOUNT, AZURE_STORAGE_ACCESS_KEY);
  const pipeline = newPipeline(sharedKeyCredential);
  const blobServiceClient = new BlobServiceClient(`https://${AZURE_STORAGE_ACCOUNT}.blob.core.windows.net`, pipeline);
  const containerClient = blobServiceClient.getContainerClient(CONTAINER_NAME);
  const blockBlobClient = containerClient.getBlockBlobClient(blobName);
  return blockBlobClient;
};

export const uploadModelImage = async ({ file, folder }) => {
  try {
    const CDN = "https://simulanislegacy.blob.core.windows.net";
    const CONTAINER_NAME = ENV.CONTAINER_NAME;
    const BASE_FOLDER = ENV.BASE_FOLDER;
    const ENVIRONMENT = ENV.ENVIRONMENT;

    const blobPath = `${BASE_FOLDER}${ENVIRONMENT}/${folder}/`;

    let _uuid = uuid();
    const fileExt = file.originalname.split(".").pop().toLowerCase();
    const blobName = blobPath + (_uuid + "." + fileExt);
    const blockBlobClient = getBlobContainerClient(blobName);

    let fileBuffer = file.buffer;
    const fileSize = file.size;

    const stream = Readable.from(fileBuffer);
    const uploadOptions = { bufferSize: 4 * 1024 * 1024, maxBuffers: 20 };

    await blockBlobClient.uploadStream(stream, uploadOptions.bufferSize, uploadOptions.maxBuffers, {
      blobHTTPHeaders: {
        blobContentType: file.mimetype,
        blobContentLength: fileSize.toString(),
      },
    });

    const fileUrl = `${CDN}/${CONTAINER_NAME}/${blobName}`;

    return {
      // fileName: file.originalname,
      // mimetype: file.mimetype,
      // size: file.size,
      uuid: _uuid,
      url: fileUrl,
    };
  } catch (error) {
    console.error(error);
    throw new Error("File upload failed: " + error.message);
  }
};

export const uploadPrefix = (type) => {
  return async function (req, res, next) {
    switch (type) {
      case "MODEL.MEDIA.IMAGE":
        var { uuid, fileType } = req.params;
        req.folder = `modelLibrary/${uuid}/${fileType}`;
        break;
    }
    next();
  };
};

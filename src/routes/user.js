import { Router } from "express";
import multer from "multer";
import { uploadPrefix } from "../utils/upload.js";
import { uploadModelResource } from "../controllers/uploadController.js";
import { authMiddleware } from "../middlewares/auth.js";
import { createNewModel, updateModel } from "../controllers/UserController.js";
const router = Router();
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });



router.post("/create/model/:id", authMiddleware, createNewModel);
router.post("/update/model/:id", authMiddleware, updateModel);
router.post(
  "/upload/resource/:uuid/:fileType",
  authMiddleware,
  upload.array("files"),
  uploadPrefix("MODEL.MEDIA.IMAGE"),
  uploadModelResource
);



export default router;

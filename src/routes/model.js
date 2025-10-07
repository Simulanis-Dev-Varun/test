import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.js";
import { fetchBaseModelList, fetchModelDetails, fetchModelList } from "../controllers/modelController.js";

const router = Router();

router.get("/base/list", authMiddleware, fetchBaseModelList);
router.get("/list", authMiddleware, fetchModelList);
router.get("/details/:id", authMiddleware, fetchModelDetails);

export default router;

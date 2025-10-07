import { Router } from "express";
import userRoutes from "./user.js";
import modelRoutes from "./model.js";
const router = Router();

router.use("/user", userRoutes);
router.use("/model", modelRoutes);

export default router;

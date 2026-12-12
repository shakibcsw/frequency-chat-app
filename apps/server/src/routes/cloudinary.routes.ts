import express, { type Router } from "express";
import { getCloudinaryAuth } from "../controllers/cloudinary.controllers.js";
import { requireAuth } from "../middlewares/auth.middlewares.js";

const router: Router = express.Router();

router.use(requireAuth);

router.get("/", getCloudinaryAuth);

export default router;

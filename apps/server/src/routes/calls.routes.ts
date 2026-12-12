import express, { type Router } from "express";
import { getCallLogs } from "../controllers/calls.controllers.js";
import { requireAuth } from "../middlewares/auth.middlewares.js";

const router: Router = express.Router();

router.get("/", requireAuth, getCallLogs);

export default router;

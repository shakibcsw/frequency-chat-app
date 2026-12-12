import express, { type Router } from "express";
import {
  createConversation,
  deleteConversation,
  getConversationById,
  getConversations,
  updateConversation,
} from "../controllers/conversations.controllers.js";
import { requireAuth } from "../middlewares/auth.middlewares.js";

const conversationsRouter: Router = express.Router();

conversationsRouter.use(requireAuth);

conversationsRouter.get("/", getConversations);
conversationsRouter.get("/:id", getConversationById);
conversationsRouter.post("/", createConversation);
conversationsRouter.put("/:id", updateConversation);
conversationsRouter.delete("/:id", deleteConversation);

export default conversationsRouter;

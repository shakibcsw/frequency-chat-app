import express, { type Router } from "express";
import {
  createMessage,
  getMessages,
  updateMessages,
  markAllAsRead,
  searchMessages,
} from "../controllers/messages.controllers.js";
import { requireAuth } from "../middlewares/auth.middlewares.js";

const messagesRouter: Router = express.Router();

messagesRouter.use(requireAuth);

messagesRouter.post("/:conversationId", createMessage);
messagesRouter.get("/:conversationId", getMessages);
messagesRouter.get("/search/:conversationId", searchMessages);
messagesRouter.put("/read/:conversationId", markAllAsRead);
messagesRouter.put("/", updateMessages);

export default messagesRouter;

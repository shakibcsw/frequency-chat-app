import express, { type Router } from "express";
import {
  getNotifications,
  markAsRead,
  markAllAsRead,
} from "../controllers/notifications.controllers.js";

const router: Router = express.Router();

router.get("/:userId", getNotifications);
router.put("/:notificationId/read", markAsRead);
router.put("/user/:userId/read-all", markAllAsRead);

export default router;

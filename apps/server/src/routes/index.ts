import express, { type Router } from "express";
import cloudinarySignatureRouter from "./cloudinary.routes.js";
import conversationsRouter from "./conversations.routes.js";
import messageRouter from "./messages.routes.js";
import usersRouter from "./users.routes.js";
import callsRouter from "./calls.routes.js";
import notificationsRouter from "./notifications.routes.js";

const router: Router = express.Router();

router.use("/messages", messageRouter);
router.use("/users", usersRouter);
router.use("/conversations", conversationsRouter);
router.use("/cloudinary-signature", cloudinarySignatureRouter);
router.use("/calls", callsRouter);
router.use("/notifications", notificationsRouter);

export default router;

import express, { type Router } from "express";
import { getUsers } from "../controllers/users.controllers.js";
import { requireAuth } from "../middlewares/auth.middlewares.js";

const usersRouter: Router = express.Router();

usersRouter.use(requireAuth);

usersRouter.get("/", getUsers);

export default usersRouter;

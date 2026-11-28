import express from "express";
import {
  getConversationById,
  getConversations,
  getUsers,
  postMessage,
} from "../controllers/message.controller.js";
import { authenticated } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";

const routes = express.Router();

routes.get("/users", authenticated, getUsers);
routes.get("/conversations", authenticated, getConversations);
routes.get("/conversation/:id", authenticated, getConversationById);
routes.post("/send/:id", authenticated, upload.single("media"), postMessage);
export default routes;

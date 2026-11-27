import express from "express";
import { user, userById } from "../controller/userController.js";
const router = express.Router();

router.get("/", user);

router.get("/:id", userById);

export default router;

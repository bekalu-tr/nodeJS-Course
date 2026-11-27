import express from "express";
import { student, getStudentById } from "../controller/studentController.js";
const router = express.Router();

router.get("/", student);

router.get("/:id", getStudentById);

export default router;

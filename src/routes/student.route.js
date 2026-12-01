import e from "express";
import {
  getAllStudent,
  createNewStudent,
  getById,
  updateStudents,
} from "../controllers/student.controller.js";

const router = e.Router();

router.get("/", getAllStudent);
router.post("/", createNewStudent);
router.get("/:id", getById);
router.put("/:id", updateStudents);
export default router;

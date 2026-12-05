import e from "express";
import {
  getAllStudent,
  createNewStudent,
  getById,
  updateStudents,
  patchStudentById,
  deleteStudentById,
} from "../controllers/student.controller.js";
import verifyToken from "../middleware/auth.middleware.js";
import authRole from "../middleware/role.middleware.js";
const router = e.Router();

router.get("/", verifyToken, getAllStudent);
router.post("/", createNewStudent);
router.get("/:id", getById);
router.put("/:id", updateStudents);
router.patch("/:id", patchStudentById);
router.delete("/:id", verifyToken, authRole("admin"), deleteStudentById);
export default router;

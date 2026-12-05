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
import checkStudentOwnership from "../middleware/ownerShip.middleware.js";
import validate from "../middleware/validation.middleware.js";
import { studentSchema } from "../validations/student.validation.js";
import { updateStudentSchema } from "../validations/student.validation.js";
const router = e.Router();

router.get("/", verifyToken, authRole("admin"), getAllStudent);
router.post(
  "/",
  verifyToken,
  authRole("admin"),
  validate(studentSchema),
  createNewStudent,
);
router.get("/:id", verifyToken, checkStudentOwnership, getById);
router.put(
  "/:id",
  verifyToken,
  checkStudentOwnership,
  validate(studentSchema),
  updateStudents,
);
router.patch(
  "/:id",
  verifyToken,
  checkStudentOwnership,
  validate(updateStudentSchema),
  patchStudentById,
);
router.delete("/:id", verifyToken, authRole("admin"), deleteStudentById);
export default router;

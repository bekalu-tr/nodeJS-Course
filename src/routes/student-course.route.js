import e from "express";
import {
  insertStudCourse,
  getStudentsCourse,
  deleteStudent,

  // updateStudents,
} from "../controllers/student-course-controller.js";
const router = e.Router();
router.get("/students");
router.post("/:id/:courseId", insertStudCourse);
router.get("/:studentId", getStudentsCourse);
router.delete("/:studentId", deleteStudent);
// router.patch("/:studentId", updateStudents);
export default router;

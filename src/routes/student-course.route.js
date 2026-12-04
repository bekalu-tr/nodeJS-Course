import e from "express";
import {
  insertStudCourse,
  getStudentsCourse,
  deleteStudent,
  enrollCourses,
  // updateStudents,
} from "../controllers/student-course-controller.js";
const router = e.Router();

router.post("/:studentId/enroll-many", enrollCourses);
router.post("/:id/:courseId", insertStudCourse);
router.get("/:studentId", getStudentsCourse);
router.delete("/:studentId", deleteStudent);
// router.patch("/:studentId", updateStudents);
export default router;

import {
  insertCourse,
  getCoursesById,
  getStudentById,
  deleteStudentById,
  enrollStudentsCourses,
} from "../models/student-course.model.js";

export const insertStudCourse = async (req, res, next) => {
  try {
    const { id, courseId } = req.params;

    const result = await insertCourse(id, courseId);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

export const getStudentsCourse = async (req, res, next) => {
  try {
    const studentId = Number(req.params.studentId);
    const resp = await getStudentById(studentId);
    if (!resp) {
      return res.status(404).json({ message: "Student not found" });
    }

    const result = await getCoursesById(studentId);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const deleteStudent = async (req, res, next) => {
  try {
    const studentId = req.params.studentId;
    const student = await getStudentById(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    const result = await deleteStudentById(studentId);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const enrollCourses = async (req, res, next) => {
  try {
    const studentId = req.params.studentId;
    const { courseIds } = req.body;
    if (!Array.isArray(courseIds) || courseIds.length === 0) {
      res.status(400).json({ message: "Provide the correct array." });
    }
    const results = courseIds.every((courseId) => {
      return typeof courseId === "number";
    });
    if (!results) {
      res.status(400).json({ message: "Invalid inputs." });
    }
    const result = await enrollStudentsCourses(studentId, courseIds);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

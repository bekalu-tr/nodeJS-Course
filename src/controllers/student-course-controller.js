import {
  insertCourse,
  getCoursesById,
  getStudentById,
  deleteStudentById,
} from "../models/student-course.model.js";

export const insertStudCourse = async (req, res) => {
  try {
    const { id, courseId } = req.params;

    const result = await insertCourse(id, courseId);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getStudentsCourse = async (req, res) => {
  try {
    const studentId = Number(req.params.studentId);
    const resp = await getStudentById(studentId);
    if (!resp) {
      return res.status(404).json({ message: "Student not found" });
    }

    const result = await getCoursesById(studentId);

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteStudent = async (req, res) => {
  try {
    const studentId = req.params.studentId;
    const student = await getStudentById(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    const result = await deleteStudentById(studentId);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// export const updateStudents = async (req, res) => {
//   try {
//     const studentId = req.params.studentId;

//     const result = await patchStudent(studentId);
//     res.status(200).json(result);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

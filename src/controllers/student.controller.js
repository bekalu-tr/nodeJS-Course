import {
  findAll,
  createStudent,
  getStudentById,
  updateStudent,
  patchStudent,
} from "../models/student.model.js";

export const getAllStudent = async (req, res) => {
  try {
    const students = await findAll();
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createNewStudent = async (req, res) => {
  try {
    const { id, name, email } = req.body;
    const addNewStudent = await createStudent(id, name, email);
    res.status(201).json(addNewStudent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const student = await getStudentById(id);
    if (student.length === 0) {
      return res.status(404).json({ message: "Student not found." });
    }
    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateStudents = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, email, newId } = req.body;
    const result = await updateStudent(id, newId, name, email);
    if (result.length === 0) {
      return res.status(404).json({ message: "Student not found." });
    }
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const patchStudentById = async (req, res) => {
  try {
    const { email } = req.body;
    const id = req.params.id;
    const result = await patchStudent(id, email);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

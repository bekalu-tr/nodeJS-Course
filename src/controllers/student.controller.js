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
    next(error);
  }
};

export const createNewStudent = async (req, res, next) => {
  try {
    const { id, name, email } = req.body;
    const addNewStudent = await createStudent(id, name, email);
    res.status(201).json(addNewStudent);
  } catch (error) {
    next(error);
  }
};

export const getById = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const student = await getStudentById(id);
    if (student.length === 0) {
      return res.status(404).json({ message: "Student not found." });
    }
    res.status(200).json(student);
  } catch (error) {
    next(error);
  }
};

export const updateStudents = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { name, email, newId } = req.body;
    if (
      !name.trim() ||
      typeof name === "string" ||
      !email.trim() ||
      typeof email === "string"
    ) {
      res.status(400).json({ message: "Valid name and email required." });
    }
    const cleanEmail = email.trim().toLowerCase();

    const existing = await findStudentByEmail(cleanEmail);
    if (existing) {
      res.status(409).json({ message: "email already exist." });
    }

    const result = await updateStudent(id, newId, name, email);
    if (result.length === 0) {
      return res.status(404).json({ message: "Student not found." });
    }
    res.status(200).json(result);
  } catch (error) {
    if (error.code === 23505) {
      return res.status(409).json({ message: "email already exist." });
    }
    next(error);
  }
};

export const patchStudentById = async (req, res, next) => {
  try {
    const { email } = req.body;
    const id = req.params.id;
    const result = await patchStudent(id, email);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

import {
  findAll,
  createStudent,
  getStudentById,
  updateStudent,
  patchStudent,
  countStudentsBySearch,
  deleteStudent,
} from "../models/student.model.js";

export const getAllStudent = async (req, res, next) => {
  try {
    const {
      page = "1",
      limit = "2",
      search = "",
      sort = "name",
      order = "ASC",
    } = req.query;
    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    const allowedSort = ["name", "email"];
    const allowedOrder = ["ASC", "DESC"];
    if (
      !Number.isInteger(pageNumber) ||
      !Number.isInteger(limitNumber) ||
      limitNumber < 1 ||
      pageNumber < 1
    ) {
      return res.status(400).json({
        message: "Page and limit must be positive integers.",
      });
    }
    if (
      !allowedSort.includes(sort) ||
      !allowedOrder.includes(order.toUpperCase())
    ) {
      return res.status(400).json({
        message: "Invalid sorting parameters.",
      });
    }
    const offsetNum = (pageNumber - 1) * limitNumber;
    const students = await findAll(limitNumber, offsetNum, search, sort, order);

    const totalStudent = await countStudentsBySearch(search);
    const totalPage = Math.ceil(totalStudent / limitNumber);

    res.status(200).json({
      data: students,
      pagination: {
        currentPage: pageNumber,
        limit: limitNumber,
        totalPages: totalPage,
        totalStudents: totalStudent,
      },
    });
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

// here we use the auths
export const getById = async (req, res, next) => {
  try {
    // const id = Number(req.params.id);
    const student = await getStudentById(req.user.id);
    if (!student) {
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

export const deleteStudentById = async (req, res, next) => {
  try {
    const id = req.params.id;
    const result = await deleteStudent(id);
    res.status(200).json({
      message: "Student deleted successful.",
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

import express from "express";

const router = express.Router();
router.use(express.json());
const students = [
  { id: 1, name: "Daniel", age: 20 },
  { id: 2, name: "Samuel", age: 22 },
];

router.get("/", (req, res) => {
  res.send(students);
});

router.post("/", (req, res) => {
  const newStudent = req.body;
  students.push(newStudent);
  res.status(201).send(newStudent);
});

router.put("/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = students.findIndex((student) => student.id === id);

  if (index === -1) {
    res.status(404).json({ message: "student not found." });
  }
  students[index] = { id, ...req.body };
  res.json(students[index]);
});

router.delete("/:id", (req, res) => {
  const delId = Number(req.params.id);

  const item = students.findIndex((student) => student.id === delId);

  if (item === -1) {
    res.status(404).json({ message: "Student not found." });
  }

  students.splice(item, 1);
  res.json({ message: "Student succesfully deleted." });
});

export default router;

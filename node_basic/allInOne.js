import path from "path";
import fs from "fs";
import os from "node:os";
import { EventEmitter } from "node:events";

// Part 1:
console.log(path.dirname("nodeJs-Course/allInOne.js"));

console.log(path.join("nodeJs-Course", "students.json"));

console.log(path.extname("allInOne.js"));
console.log(path.basename("nodeJs-Course/student.json"));

// Part2:

async function createFile() {
  try {
    const student = [
      {
        name: "A",
        id: 1,
        age: 21,
        department: "Software Engineering",
      },
      {
        name: "B",
        id: 2,
        age: 12,
        department: "Computer Engineering",
      },
      {
        name: "C",
        id: 3,
        age: 12,
        department: "Electrical Engineering",
      },
    ];
    await fs.writeFile("student.json", JSON.stringify(student));

    console.log("Student created!");

    const data = await fs.readFile("student.json", "utf-8");
    const existing = JSON.parse(data);
    console.log(existing);
  } catch (error) {
    console.log(error.message);
  }
}
createFile();
async function updateById(id, newName) {
  try {
    const data = await fs.readFile("student.json", "utf-8");
    const students = JSON.parse(data);
    const newStudent = students.map((student) => {
      if (student.id === id) {
        return { ...student, name: newName };
      }
      return student;
    });
    await fs.writeFile("student.json", JSON.stringify(newStudent, null, 2));
    console.log("Updated!");
  } catch (error) {
    console.log(error.message);
  }
}
updateById(2, "Matilva");

async function deleteStudent(id) {
  try {
    const data = await fs.readFile("student.json", "utf-8");
    const students = JSON.parse(data);
    const newStudent = students.filter((student) => student.id != id);
    await fs.writeFile("student.json", JSON.stringify(newStudent));
  } catch (error) {
    console.log(error.message);
  }
}
deleteStudent(2);
console.log("OS:" + os.platform());
console.log("Cpu Arch:" + os.arch());
console.log("# Cpu cores:" + os.cpus().length);
console.log("Free Ram:" + os.freemem());
console.log("Total RAm:" + os.totalmem());

const myEmitter = new EventEmitter();
myEmitter.on("StudentAdded", () => {
  console.log("student added successfully");
});
myEmitter.on("StudentUpdated", () => {
  console.log("student updated successfully");
});
myEmitter.on("StudentDeleted", () => {
  console.log("student deleted successfully");
});

myEmitter.emit("studentAdded");
myEmitter.emit("StudentUpdated");
myEmitter.emit("StudentDeleted");

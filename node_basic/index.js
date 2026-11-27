// // import sub, { add } from "./Math.js";
// const { sub, add } = require("./Math.js");
// // NameSpace : where/space the variable or function is accessiable.
// // NameSpace Collision

// // Using Object to Avoid NameSpace global collision
// let first = {
//   x() {
//     console.log("Hello A");
//   },
// };

// let second = {
//   x() {
//     console.log("Hello B");
//   },
// };

// console.log(second.x());
// console.log(first.x());
// console.log(add(13, 4));
// console.log(sub(10, 8));

// // IIFE to Avoid NameSpace global collision
// (() => {
//   let x = 10;
//   console.log("IIFE" + x);

//   function addOne() {
//     console.log("Developer A");
//     console.log(x + 1);
//   }
//   addOne();
// })();

// (function () {
//   console.log("Developer B");

//   let x = 40;
//   console.log("IIFE" + x);

//   function addOne() {
//     console.log(x + 1);
//   }
//   addOne();
// })();

// console.log(module);

// import path from "path";

// console.log(path.join("nodeJS-Course", "index.js"));
// console.log(path.resolve("nodeJS-Course", "index.js"));
// console.log(path.basename("nodeJS-Course/index.js"));
// console.log(path.dirname("nodeJS-Course/index.js"));
// console.log(path.extname("nodeJS-Course/index.js"));
// console.log(path.parse("nodeJS-Course/index.js"));
// console.log(__dirname);

// import fs from "fs";

// fs.writeFile("nodeJs-Course", "This is my first node fs file!", (err) => {
//   if (err) {
//     throw err;
//   }
//   console.log("File Created Successfully!");
// });

// fs.readFile("nodejs-Course", "utf-8", (err, data) => {
//   if (err) throw err;
//   console.log(data);
// });

// fs.appendFile("nodeJs-Course","\n Welcome to my node app!",(err)=>{
//     if(err) throw err;
//     console.log("Content Added!");

// });

// import fs from "fs/promises";

// async function manageFile() {
//   try {
//     await fs.writeFile("my.txt", "This is my file!");
//     console.log("Created Successfully!");
//     const data = await fs.readFile("my.txt", "utf-8");
//     console.log(data);

//     await fs.appendFile("my.txt", "\n Welcome to node js.");

//     console.log("Content Added");
//     const data1 = await fs.readFile("my.txt", "utf-8");
//     console.log(data1);
//   } catch (error) {
//     console.log(error.message);
//   }
// }

// manageFile();

// async function createStudent() {
//   try {
//     const student = [
//       {
//         id: 1,
//         name: "bekalu",
//         age: 21,
//       },
//       {
//         id: 2,
//         name: "Samuel",
//         age: 16,
//       },
//       {
//         id: 3,
//         name: "Daniel",
//         age: 6,
//       },
//     ];
//     await fs.writeFile("student.json", JSON.stringify(student, null, 2));
//     console.log("Created sucessfully!");

//     const data = await fs.readFile("student.json", "utf8");
//     const existing = JSON.parse(data);
//     console.log(existing);

//     existing.push({
//       id: 4,
//       name: "Amanuel",
//       age: 16,
//     });
//     await fs.writeFile("student.json", JSON.stringify(existing, null, 2));
//     console.log("Student added!");
//     const data3 = await fs.readFile("student.json", "utf8");
//     const existing3 = JSON.parse(data3);
//     console.log(existing3);
//   } catch (error) {
//     console.log(error.message);
//   }
// }
// createStudent();

// async function deleteStudent(id) {
//   try {
//     const data = await fs.readFile("student.json");
//     const olds = JSON.parse(data);

//     const news = olds.filter((old) => {
//       return old.id != id;
//     });
//     await fs.writeFile("student.json", JSON.stringify(news, null, 2));

//     const updated = await fs.readFile("student.json");
//     const upd = JSON.parse(updated);
//     console.log(upd);
//     console.log("Student successfully deleted!");
//   } catch (error) {
//     console.log(error.message);
//   }
// }
// deleteStudent(3);

// async function updateStudent(id, newname) {
//   try {
//     const data = await fs.readFile("student.json", "utf-8");
//     const students = JSON.parse(data);

//     const updated = students.map((student) => {
//       if (student.id === id) {
//         return { ...student, name: newname };
//       }
//       return student;
//     });

//     await fs.writeFile("student.json", JSON.stringify(updated, null, 2));
//     console.log("Updated!");
//   } catch (error) {
//     console.log(error.message);
//   }
// }

// updateStudent(1, "Abrish");

import os from "node:os";
import fs from "fs";
// console.log(os.platform());
// console.log(os.freemem());
// console.log(os.homedir());
// console.log(os.cpus().length);

// console.log("Total RAM:", os.totalmem() / 1024 / 1024, "MB");
// console.log("Free RAM:", os.freemem() / 1024 / 1024, "MB");

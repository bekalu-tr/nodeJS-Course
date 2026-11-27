// function add(a, b) {
//   return a + b;
// }
// function sub(a, b) {
//   return a - b;
// }

// module.exports = {
//   sub,
//   add,
// };
// console.log(module);

import http from "node:http";
import fs from "fs/promises";
import path from "node:path";
const PORT = process.env.PORT;

import { fileURLToPath } from "node:url";
import { stringify } from "node:querystring";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
console.log(__dirname);

console.log(__filename);

const server = http.createServer((req, res) => {
  console.log(req.url);
  if (req.url === "/") {
    res.statusCode = 200;
    res.write("<h1>The Home Page.</h1>");
    res.end();
  } else if (req.url === "/About") {
    res.statusCode = 200;
    res.write("<h1>The About page.</h1>");
    res.end();
  } else {
    res.statusCode = 500;
    res.write("<h1>Server Error</h1>");
    res.end();
  }
});

server.listen(5000, () => {
  console.log("Server in running on the Port 5000.");
});

// const server = http.createServer(async (req, res) => {
//   const url = new URL(req.url, `http://${req.headers.host}`);
//   const filePath = url.pathname;
//   console.log(filePath);

//   if (filePath === "/index.html") {
//     try {
//       const data = await fs.readFile("index.html", "utf8");
//       res.setHeader("Content-Type", "text/html");
//       res.write(data);
//       res.end();
//     } catch (error) {
//       res.statusCode = 500;
//       res.end("Error in reading file.");
//       console.log(error.message);
//     }
//   } else {
//     res.end("Hello there");
//   }
// });

// server.listen(5000, () => {
//   console.log("Server in running on the Port 5000.");
// });

// const server = http.createServer(async (req, res) => {
//   const url = new URL(req.url, `http://${req.headers.host}`);
//   const filePath = url.pathname;

//   if (filePath === "/index.html") {
//     console.log(req.url);

//     try {
//       const data = await fs.readFile("index.html", "utf-8");
//       res.setHeader("Content-Type", "text/html");
//       res.end(data);
//     } catch (error) {
//       res.statusCode = 500;
//       res.end("Error on reading file.");
//       console.log(error.message);
//     }
//   } else {
//     res.end("Hello there");
//   }
// });
// server.listen(5000, () => {
//   console.log("Server in running on the Port 5000.");
// });

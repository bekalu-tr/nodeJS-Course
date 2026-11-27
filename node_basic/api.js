import http from "http";
const PORT = process.env.PORT || 5000;

const student = [
  {
    name: "Amanuel",
    id: 1,
    age: 11,
  },
  {
    name: "Daniel",
    id: 2,
    age: 7,
  },
  {
    name: "Samuel",
    id: 3,
    age: 17,
  },
];

const myMiddleWare = (req, res, next) => {
  console.log(`${req.method} && ${req.url}`);
  next();
};
const server = http.createServer((req, res) => {
  myMiddleWare(req, res, () => {
    if (req.url === "/api/students" && req.method === "GET") {
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(student));
    } else if (req.url === "/api/students/1" && req.method === "GET") {
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(student[0]));
    } else if (req.url === "/api/students/2" && req.method === "GET") {
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(student[1]));
    } else if (req.url === "/api/students/3" && req.method === "GET") {
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(student[2]));
    } else {
      res.statusCode = 404;
      res.end("Error");
    }
  });
});

server.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});

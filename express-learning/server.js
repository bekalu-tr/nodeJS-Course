// import express from "express";
// import studentRoute from "./Router/studentRoute.js";
// import productRoute from "./building-REST-Api/product-management-api.js";
// import userRoute from "./Router/userRoute.js";
// import apiRoute from "./building-REST-Api/student-manage-api.js";
// import "dotenv/config";
// const PORT = process.env.PORT || 5000;

// const app = express();

// const logger = (req, res, next) => {
//   console.log(req.method, req.url);
//   next();
// };
// app.use(logger);

// app.get("/error", (req, res, next) => {
//   next(new Error("something went wrong!"));
// });
// app.use("/user", userRoute);
// app.use("/student", apiRoute);
// app.use("/product", productRoute);

// app.use((err, req, res, next) => {
//   console.log(err.message);
//   res.status(500).send("Internal server error");
// });

// app.listen(PORT, () => {
//   console.log(`server is running on port ${PORT}`);
// });

// app.get("/students", (req, res) => {
//   console.log(req.query);

//   res.json(req.query);
// });

// app.get("/", (req, res) => {
//   res.setHeader("Content-Type", "text/html");
//   res.statusCode = 200;
//   res.send("<h1>The Home page.</h1>");
// });

// app.get("/about", (req, res) => {
//   res.send("<h1>the about page.</h1>");
// });
// app.get("/student", (req, res) => {
//   res.json({
//     name: "Amu",
//     id: "1212",
//     age: 12,
//   });
// });
import express from "express";
import "dotenv/config";
const PORT = process.env.PORT || 5000;
const app = express();
app.use((req, res, next) => {
  console.log("Middleware 1");
  next();
});

app.use((req, res, next) => {
  console.log("Middleware 2");
  next();
});

app.get("/", (req, res) => {
  console.log("Route handler");
  res.send("Hello Express");
});
app.get("/", (req, res) => {
  res.json({ message: "Welcome to express" });
});

app.get("/students", (req, res) => {
  res.setHeader("Content_Type", "text/html");
  console.log(req.params);
  console.log(req.query.name);

  res.status(200).json([
    {
      name: "abel",
      age: 21,
      department: "software",
    },
    {
      name: "sami",
      age: 16,
      department: "medicene",
    },
  ]);
});

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});

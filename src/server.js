import "dotenv/config";
import express from "express";
import studentRoutes from "./routes/student.route.js";
import studentCourseRoutes from "./routes/student-course.route.js";
import authRoutes from "./routes/auth.routes.js";
import handleError from "./middleware/error-handler-middleware.js";
const PORT = process.env.PORT || 5000;
const app = express();

app.use(express.json());
app.use("/api/students", studentRoutes);
app.use("/students/courses", studentCourseRoutes);
app.use("/api/auth", authRoutes);
app.use(handleError);
app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});

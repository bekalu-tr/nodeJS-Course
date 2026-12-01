import "dotenv/config";
import express from "express";
import studentRoutes from "./routes/student.route.js";
const PORT = process.env.PORT || 5000;
const app = express();

app.use(express.json());
app.use("/students", studentRoutes);
app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});

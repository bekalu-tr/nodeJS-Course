// import pool from "./db.js";
// const name = "abrish";
// const email = "sami123@gmail.com";
// const id = 1;

// const getStudentData = async () => {
//   try {
//     const result = await pool.query("select * from students ");
//     console.log(result.rows);
//   } catch (error) {
//     console.log(error.message);
//   } finally {
//     await pool.end();
//   }
// };

// getStudentData();
import "dotenv/config";
import pool from "./db.js";

const PORT = process.env.PORT || 5000;
import e from "express";

const app = e();
app.use(e.json());
app.get("/students", async (req, res) => {
  try {
    const result = await pool.query("select * from students");
    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/students/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "invalid ID.",
      });
    }
    console.log(id);

    const result = await pool.query("select * from students where id=$1", [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "student not found",
      });
    }
    return res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post("/students", async (req, res) => {
  try {
    const { id, name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({
        message: "Name and email are required",
      });
    }
    if (!email.includes("@")) {
      return res.status(400).json({
        message: "invalid email",
      });
    }
    const result = await pool.query(
      "insert into students(id,name,email) values($1,$2,$3) returning*",
      [id, name, email],
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        message: "Email already exists",
      });
    }
    res.status(500).json({
      message: error.message,
    });
  }
});

app.delete("/students/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const result = await pool.query(
      "delete from  students   where id=$1 returning *",
      [id],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "student not found.",
      });
    }
    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.put("/students/:id", async (req, res) => {
  try {
    const ids = req.params.id;
    const { id, name, email } = req.body;
    const result = await pool.query(
      "update students set id = $1, email=$2, name=$3 where id=$4 returning *",
      [id, email, name, ids],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "student not found" });
    }
    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.patch("/students/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { name } = req.body;
    const result = await pool.query(
      "update students set name =$1 where id=$2 returning *",
      [name, id],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "student not found." });
    }
    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});

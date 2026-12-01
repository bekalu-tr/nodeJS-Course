import pool from "./db.js";

const email = "sami123@gmail.com";
const id = 2;

const updateStudentData = async () => {
  try {
    const result = await pool.query(
      "delete from students where id = $1 returning *",
      [id],
    );
    console.log(result.rows);
  } catch (error) {
    console.log(error.message);
  } finally {
    await pool.end();
  }
};

updateStudentData();

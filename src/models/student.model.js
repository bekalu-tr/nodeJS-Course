import pool from "../config/db.js";

export const findAll = async (limit, offset) => {
  const result = await pool.query("select * from students limit $1 offset $2", [
    limit,
    offset,
  ]);

  return result.rows;
};

export const createStudent = async (id, name, email) => {
  const newStudent = await pool.query(
    "insert into students(id,name,email) values($1,$2,$3) returning *",
    [id, name, email],
  );

  return newStudent.rows[0];
};

export const getStudentById = async (id) => {
  const result = await pool.query("select * from students where id=$1", [id]);
  return result.rows;
};

export const updateStudent = async (oldId, newId, name, email) => {
  const result = pool.query(
    "update students set id=$1, name=$2,email=$3 where id=$4 returning *",
    [newId, name, email, oldId],
  );
  return (await result).rows[0];
};
export const patchStudent = async (studentId, email) => {
  const result = await pool.query(
    "update students set email = $1 where id=$2 returning *",
    [email, studentId],
  );

  return result.rows[0];
};

export const findStudentByEmail = async (email) => {
  const result = await pool.query("select * from students where email=$1", [
    email,
  ]);
  return result.rows[0];
};

export const countStudents = async () => {
  const result = await pool.query("SELECT COUNT(*) FROM students");

  return Number(result.rows[0].count);
};

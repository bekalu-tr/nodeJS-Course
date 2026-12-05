import pool from "../config/db.js";

export const findAll = async (limit, offset, search, sort, order) => {
  const allowedSort = ["name", "email"];
  const allowedOrder = ["ASC", "DESC"];

  if (!allowedSort.includes(sort)) sort = "name";
  if (!allowedOrder.includes(order.toUpperCase())) order = "ASC";

  const result = await pool.query(
    `SELECT * FROM students
     WHERE name ILIKE $3 OR email ILIKE $3
     ORDER BY ${sort} ${order}
     LIMIT $1 OFFSET $2`,
    [limit, offset, `%${search}%`],
  );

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

export const countStudentsBySearch = async (search) => {
  const result = await pool.query(
    "SELECT COUNT(*) FROM students where name ilike $1 or email ilike $1",
    [`%${search}%`],
  );

  return Number(result.rows[0].count);
};

export const deleteStudent = async (id) => {
  const result = await pool.query(
    "delete from students where id =$1 returning *",
    [id],
  );
  return result.rows[0];
};

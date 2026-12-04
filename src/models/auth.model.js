import pool from "../config/db.js";

export const findUserEmail = async (email) => {
  const result = pool.query("select * from users where email=$1", [email]);
  return (await result).rows[0];
};

export const createUser = async (name, email, passwordHash) => {
  const result = await pool.query(
    "insert into users(name,email,password_hash) values($1,$2,$3) returning id,name,email,role",
    [name, email, passwordHash],
  );

  return result.rows[0];
};

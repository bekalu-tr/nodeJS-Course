import pg from "pg";
const { Pool } = pg;
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "student_management",
  password: "133403bk",
  port: 5432,
});

export default pool;

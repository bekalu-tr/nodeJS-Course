import pool from "../config/db.js";

export const insertCourse = async (studentId, courseId) => {
  const result = await pool.query(
    "insert into stud_courses (stud_id,course_id) values ($1,$2) returning *",
    [studentId, courseId],
  );
  return result.rows[0];
};

export const getCoursesById = async (studentId) => {
  const result = await pool.query(
    "select courses.id, courses.title from stud_courses inner join courses on stud_courses.course_id =courses.id where stud_courses.stud_id=$1",
    [studentId],
  );
  return result.rows;
};

export const getStudentById = async (studId) => {
  const result = await pool.query("select id,name from stud where id=$1", [
    studId,
  ]);
  return result.rows[0];
};

export const deleteStudentById = async (studentId) => {
  const result = await pool.query(
    "delete from stud  where id = $1 returning *",
    [studentId],
  );

  return result.rows[0];
};

export const enrollStudentsCourses = async (studentId, courseIds) => {
  const client = await pool.connect();

  try {
    await client.query("begin");

    for (const courseId of courseIds) {
      await client.query(
        "insert into stud_courses(stud_id,course_id) values($1,$2)",
        [studentId, courseId],
      );
    }

    await client.query("commit");
    return { message: "All courses are enrolled succesfully." };
  } catch (error) {
    await client.query("rollback");
    throw error;
  } finally {
    client.release();
  }
};

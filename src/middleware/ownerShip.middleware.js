import pool from "../config/db.js";

const checkStudentOwnership = async (req, res, next) => {
  try {
    // Admin can access any student
    if (req.user.role === "admin") {
      return next();
    }

    const studentId = req.params.id;
    const userId = req.user.id;

    const result = await pool.query(
      "SELECT id FROM students WHERE id = $1 AND user_id = $2",
      [studentId, userId],
    );

    if (result.rows.length === 0) {
      return res.status(403).json({
        message: "Access denied. This is not your student record.",
      });
    }

    next();
  } catch (error) {
    next(error);
  }
};

export default checkStudentOwnership;

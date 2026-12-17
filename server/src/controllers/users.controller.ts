import type { RequestHandler } from "express";
import { pool } from "../db.js";
import { HttpError } from "../utils/httpError.js";
import { parseId } from "../utils/parseId.js";

// GET /api/users/students  (admin)
export const listStudents: RequestHandler = async (_req, res) => {
  const result = await pool.query(
    `SELECT
       u.id, u.name, u.email, u.created_at,
       COUNT(r.id)::int AS course_count
     FROM users u
     LEFT JOIN registrations r ON r.student_id = u.id
     WHERE u.role = 'student'
     GROUP BY u.id
     ORDER BY u.name`
  );

  res.json({ students: result.rows });
};

// DELETE /api/users/students/:id  (admin)
export const deleteStudent: RequestHandler = async (req, res) => {
  const id = parseId(req.params.id, "student id");

  const result = await pool.query(
    `DELETE FROM users WHERE id = $1 AND role = 'student' RETURNING id`,
    [id]
  );

  if (!result.rows[0]) throw new HttpError(404, "Student not found");
  res.json({ ok: true });
};

// GET /api/users/stats  (admin)
export const getStats: RequestHandler = async (_req, res) => {
  const result = await pool.query(
    `SELECT
       (SELECT COUNT(*) FROM users WHERE role = 'student')::int AS students,
       (SELECT COUNT(*) FROM courses)::int AS courses,
       (SELECT COUNT(*) FROM registrations)::int AS registrations`
  );

  res.json({ stats: result.rows[0] });
};

import type { RequestHandler } from "express";
import { pool } from "../db.js";
import { HttpError } from "../utils/httpError.js";
import { parseId } from "../utils/parseId.js";
import { isUniqueViolation } from "../utils/pgErrors.js";
import { registrationSchema } from "../validation/course.schemas.js";

// POST /api/registrations  (student)
export const registerForCourse: RequestHandler = async (req, res) => {
  const { courseId } = registrationSchema.parse(req.body);
  const studentId = req.user!.id;

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Lock this course row so two students can't take the last seat at the same time
    const course = await client.query(
      `SELECT id, code, capacity FROM courses WHERE id = $1 FOR UPDATE`,
      [courseId]
    );

    if (!course.rows[0]) throw new HttpError(404, "Course not found");

    const taken = await client.query(
      `SELECT COUNT(*)::int AS count FROM registrations WHERE course_id = $1`,
      [courseId]
    );

    if (taken.rows[0].count >= course.rows[0].capacity) {
      throw new HttpError(409, `${course.rows[0].code} is full`);
    }

    const result = await client.query(
      `INSERT INTO registrations (student_id, course_id)
       VALUES ($1, $2)
       RETURNING id, student_id, course_id, created_at`,
      [studentId, courseId]
    );

    await client.query("COMMIT");
    res.status(201).json({ registration: result.rows[0] });
  } catch (err) {
    await client.query("ROLLBACK");

    if (isUniqueViolation(err)) {
      throw new HttpError(409, "You are already registered for this course");
    }
    throw err;
  } finally {
    client.release();
  }
};

// GET /api/registrations/me  (student)
export const myRegistrations: RequestHandler = async (req, res) => {
  const result = await pool.query(
    `SELECT
       r.id, r.created_at AS registered_at,
       c.id AS course_id, c.code, c.title, c.description
     FROM registrations r
     JOIN courses c ON c.id = r.course_id
     WHERE r.student_id = $1
     ORDER BY c.code`,
    [req.user!.id]
  );

  res.json({ registrations: result.rows });
};

// DELETE /api/registrations/:id  (student, own only)
export const cancelRegistration: RequestHandler = async (req, res) => {
  const id = parseId(req.params.id, "registration id");

  const result = await pool.query(
    `DELETE FROM registrations
     WHERE id = $1 AND student_id = $2
     RETURNING id`,
    [id, req.user!.id]
  );

  if (!result.rows[0]) throw new HttpError(404, "Registration not found");
  res.json({ ok: true });
};

// GET /api/registrations  (admin)
export const listAllRegistrations: RequestHandler = async (_req, res) => {
  const result = await pool.query(
    `SELECT
       r.id, r.created_at,
       u.id AS student_id, u.name AS student_name, u.email AS student_email,
       c.id AS course_id, c.code AS course_code, c.title AS course_title
     FROM registrations r
     JOIN users u ON u.id = r.student_id
     JOIN courses c ON c.id = r.course_id
     ORDER BY r.created_at DESC`
  );

  res.json({ registrations: result.rows });
};
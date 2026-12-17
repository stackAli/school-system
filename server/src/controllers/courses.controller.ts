import type { RequestHandler } from "express";
import { pool } from "../db.js";
import { HttpError } from "../utils/httpError.js";
import { parseId } from "../utils/parseId.js";
import { isUniqueViolation } from "../utils/pgErrors.js";
import { courseSchema } from "../validation/course.schemas.js";

const COURSE_WITH_SEATS = `
  SELECT
    c.id, c.code, c.title, c.description, c.capacity, c.created_at,
    COUNT(r.id)::int AS seats_taken,
    COALESCE(BOOL_OR(r.student_id = $1), false) AS is_registered
  FROM courses c
  LEFT JOIN registrations r ON r.course_id = c.id
`;

// GET /api/courses
export const listCourses: RequestHandler = async (req, res) => {
  const result = await pool.query(
    `${COURSE_WITH_SEATS} GROUP BY c.id ORDER BY c.code`,
    [req.user!.id]
  );
  res.json({ courses: result.rows });
};

// GET /api/courses/:id
export const getCourse: RequestHandler = async (req, res) => {
  const id = parseId(req.params.id, "course id");

  const result = await pool.query(
    `${COURSE_WITH_SEATS} WHERE c.id = $2 GROUP BY c.id`,
    [req.user!.id, id]
  );

  if (!result.rows[0]) throw new HttpError(404, "Course not found");
  res.json({ course: result.rows[0] });
};

// POST /api/courses  (admin)
export const createCourse: RequestHandler = async (req, res) => {
  const data = courseSchema.parse(req.body);

  try {
    const result = await pool.query(
      `INSERT INTO courses (code, title, description, capacity)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [data.code, data.title, data.description, data.capacity]
    );
    res.status(201).json({ course: result.rows[0] });
  } catch (err) {
    if (isUniqueViolation(err)) {
      throw new HttpError(409, `A course with code ${data.code} already exists`);
    }
    throw err;
  }
};

// PUT /api/courses/:id  (admin)
export const updateCourse: RequestHandler = async (req, res) => {
  const id = parseId(req.params.id, "course id");
  const data = courseSchema.parse(req.body);

  const taken = await pool.query(
    `SELECT COUNT(*)::int AS count FROM registrations WHERE course_id = $1`,
    [id]
  );
  const seatsTaken: number = taken.rows[0].count;

  if (data.capacity < seatsTaken) {
    throw new HttpError(
      409,
      `Capacity can't be lower than the ${seatsTaken} students already registered`
    );
  }

  try {
    const result = await pool.query(
      `UPDATE courses
       SET code = $1, title = $2, description = $3, capacity = $4
       WHERE id = $5
       RETURNING *`,
      [data.code, data.title, data.description, data.capacity, id]
    );

    if (!result.rows[0]) throw new HttpError(404, "Course not found");
    res.json({ course: result.rows[0] });
  } catch (err) {
    if (isUniqueViolation(err)) {
      throw new HttpError(409, `A course with code ${data.code} already exists`);
    }
    throw err;
  }
};

// DELETE /api/courses/:id  (admin)
export const deleteCourse: RequestHandler = async (req, res) => {
  const id = parseId(req.params.id, "course id");

  const result = await pool.query(`DELETE FROM courses WHERE id = $1 RETURNING id`, [id]);

  if (!result.rows[0]) throw new HttpError(404, "Course not found");
  res.json({ ok: true });
};
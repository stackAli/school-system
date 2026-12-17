import type { RequestHandler } from "express";
import bcrypt from "bcryptjs";
import { pool } from "../db.js";
import { HttpError } from "../utils/httpError.js";
import { clearAuthCookie, setAuthCookie, type Role } from "../utils/auth.js";
import { loginSchema, registerSchema } from "../validation/auth.schemas.js";

type PublicUser = {
  id: number;
  name: string;
  email: string;
  role: Role;
  created_at: Date;
};

const isUniqueViolation = (err: unknown) =>
  typeof err === "object" &&
  err !== null &&
  "code" in err &&
  (err as { code: string }).code === "23505";

// POST /api/auth/register
export const register: RequestHandler = async (req, res) => {
  const { name, email, password } = registerSchema.parse(req.body);
  const passwordHash = await bcrypt.hash(password, 12);

  try {
    const result = await pool.query<PublicUser>(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES ($1, $2, $3, 'student')
       RETURNING id, name, email, role, created_at`,
      [name, email, passwordHash]
    );

    const user = result.rows[0];
    setAuthCookie(res, { id: user.id, role: user.role });
    res.status(201).json({ user });
  } catch (err) {
    if (isUniqueViolation(err)) {
      throw new HttpError(409, "An account with this email already exists");
    }
    throw err;
  }
};

// POST /api/auth/login
export const login: RequestHandler = async (req, res) => {
  const { email, password } = loginSchema.parse(req.body);

  const result = await pool.query<PublicUser & { password_hash: string }>(
    `SELECT id, name, email, role, created_at, password_hash
     FROM users
     WHERE email = $1`,
    [email]
  );

  const row = result.rows[0];
  const passwordOk = row ? await bcrypt.compare(password, row.password_hash) : false;

  if (!row || !passwordOk) {
    throw new HttpError(401, "Invalid email or password");
  }

  const { password_hash: _hidden, ...user } = row;

  setAuthCookie(res, { id: user.id, role: user.role });
  res.json({ user });
};

// POST /api/auth/logout
export const logout: RequestHandler = (_req, res) => {
  clearAuthCookie(res);
  res.json({ ok: true });
};

// GET /api/auth/me  (requires login)
export const me: RequestHandler = async (req, res) => {
  const result = await pool.query<PublicUser>(
    `SELECT id, name, email, role, created_at FROM users WHERE id = $1`,
    [req.user!.id]
  );

  const user = result.rows[0];

  if (!user) {
    clearAuthCookie(res);
    throw new HttpError(401, "This account no longer exists");
  }

  res.json({ user });
};
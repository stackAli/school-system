import jwt from "jsonwebtoken";
import type { Response } from "express";
import { config } from "../config.js";

export type Role = "admin" | "student";
export type AuthUser = { id: number; role: Role };

export const AUTH_COOKIE = "token";
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

const cookieOptions = {
  httpOnly: true,
  secure: config.isProduction,
  sameSite: "lax" as const,
  path: "/",
};

export function setAuthCookie(res: Response, user: AuthUser) {
  const token = jwt.sign({ sub: String(user.id), role: user.role }, config.jwtSecret, {
    expiresIn: "7d",
  });
  res.cookie(AUTH_COOKIE, token, { ...cookieOptions, maxAge: SEVEN_DAYS_MS });
}

export function clearAuthCookie(res: Response) {
  res.clearCookie(AUTH_COOKIE, cookieOptions);
}

export function verifyToken(token: string): AuthUser {
  const payload = jwt.verify(token, config.jwtSecret);

  if (
    typeof payload === "string" ||
    !payload.sub ||
    (payload.role !== "admin" && payload.role !== "student")
  ) {
    throw new Error("Invalid token payload");
  }

  return { id: Number(payload.sub), role: payload.role };
}
import type { RequestHandler } from "express";
import { AUTH_COOKIE, verifyToken, type Role } from "../utils/auth.js";
import { HttpError } from "../utils/httpError.js";

export const requireAuth: RequestHandler = (req, _res, next) => {
  const token = req.cookies?.[AUTH_COOKIE];

  if (!token) {
    throw new HttpError(401, "Please log in");
  }

  try {
    req.user = verifyToken(token);
  } catch {
    throw new HttpError(401, "Your session has expired. Please log in again.");
  }

  next();
};

export const requireRole =
  (...roles: Role[]): RequestHandler =>
  (req, _res, next) => {
    if (!req.user) {
      throw new HttpError(401, "Please log in");
    }

    if (!roles.includes(req.user.role)) {
      throw new HttpError(403, "You don't have permission to do this");
    }

    next();
  };
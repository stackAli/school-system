import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error(err);

  const status = typeof err.status === "number" ? err.status : 500;
  const message = status === 500 ? "Something went wrong" : err.message;

  res.status(status).json({ error: message });
};
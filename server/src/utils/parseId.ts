import { HttpError } from "./httpError.js";

export function parseId(value: unknown, label = "id"): number {
  const id = Number(value);

  if (!Number.isInteger(id) || id <= 0) {
    throw new HttpError(400, `Invalid ${label}`);
  }

  return id;
}
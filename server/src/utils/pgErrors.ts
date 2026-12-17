// PostgreSQL error code 23505 = a UNIQUE rule was broken
export const isUniqueViolation = (err: unknown) =>
  typeof err === "object" &&
  err !== null &&
  "code" in err &&
  (err as { code: string }).code === "23505";
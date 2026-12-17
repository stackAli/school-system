import { z } from "zod";

export const courseSchema = z.object({
  code: z.string().trim().toUpperCase().min(2, "Course code is too short").max(20),
  title: z.string().trim().min(3, "Title must be at least 3 characters").max(150),
  description: z.string().trim().max(2000).optional().default(""),
  capacity: z.coerce
    .number()
    .int("Capacity must be a whole number")
    .min(1, "Capacity must be at least 1")
    .max(1000, "Capacity is too large"),
});

export const registrationSchema = z.object({
  courseId: z.coerce.number().int().positive("Invalid course"),
});
import { Router } from "express";
import {
  createCourse,
  deleteCourse,
  getCourse,
  listCourses,
  updateCourse,
} from "../controllers/courses.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

// Everything below needs a logged-in user
router.use(requireAuth);

router.get("/", listCourses);
router.get("/:id", getCourse);

router.post("/", requireRole("admin"), createCourse);
router.put("/:id", requireRole("admin"), updateCourse);
router.delete("/:id", requireRole("admin"), deleteCourse);

export default router;
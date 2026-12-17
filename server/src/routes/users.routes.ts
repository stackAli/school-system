import { Router } from "express";
import { deleteStudent, getStats, listStudents } from "../controllers/users.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

// The whole router is admin-only
router.use(requireAuth, requireRole("admin"));

router.get("/stats", getStats);
router.get("/students", listStudents);
router.delete("/students/:id", deleteStudent);

export default router;
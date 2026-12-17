import { Router } from "express";
import {
  cancelRegistration,
  listAllRegistrations,
  myRegistrations,
  registerForCourse,
} from "../controllers/registrations.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

// Students
router.get("/me", requireRole("student"), myRegistrations);
router.post("/", requireRole("student"), registerForCourse);
router.delete("/:id", requireRole("student"), cancelRegistration);

// Admin
router.get("/", requireRole("admin"), listAllRegistrations);

export default router;
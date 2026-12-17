import { Router } from "express";
import { login, logout, me, register } from "../controllers/auth.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", requireAuth, me);

// Temporary: proves role checks work. Remove in Phase 5.
router.get("/admin-check", requireAuth, requireRole("admin"), (_req, res) => {
  res.json({ ok: true, message: "You are an admin" });
});

export default router;
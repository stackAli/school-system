import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

router.get("/", async (_req, res) => {
  const result = await pool.query("SELECT NOW() AS time");
  res.json({ ok: true, databaseTime: result.rows[0].time });
});

export default router;
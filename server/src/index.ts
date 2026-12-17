import { app } from "./app.js";
import { config } from "./config.js";
import { pool } from "./db.js";

async function start() {
  await pool.query("SELECT 1");
  console.log("Connected to PostgreSQL");

  app.listen(config.port, () => {
    console.log(`API running on http://localhost:${config.port}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
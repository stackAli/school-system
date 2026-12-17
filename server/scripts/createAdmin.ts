import bcrypt from "bcryptjs";
import { pool } from "../src/db.js";

const [, , name, email, password] = process.argv;

if (!name || !email || !password) {
  console.log('Usage: npm run create-admin -- "Full Name" email@example.com password');
  process.exit(1);
}

if (password.length < 8) {
  console.log("Password must be at least 8 characters");
  process.exit(1);
}

const passwordHash = await bcrypt.hash(password, 12);

try {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, 'admin')
     RETURNING id, name, email, role`,
    [name.trim(), email.trim().toLowerCase(), passwordHash]
  );
  console.log("Admin created:", result.rows[0]);
} catch (err) {
  console.error("Could not create admin:", err instanceof Error ? err.message : err);
  process.exitCode = 1;
} finally {
  await pool.end();
}
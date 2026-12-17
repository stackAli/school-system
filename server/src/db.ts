import pg from "pg";
import { config } from "./config.js";

const isLocal =
  config.databaseUrl.includes("localhost") || config.databaseUrl.includes("127.0.0.1");

// DATABASE_SSL=true/false overrides the automatic choice.
// Default: SSL off for localhost, on for everything else (e.g. Render External URL).
const sslSetting = process.env.DATABASE_SSL;
const useSsl = sslSetting ? sslSetting === "true" : !isLocal;

export const pool = new pg.Pool({
  connectionString: config.databaseUrl,
  ssl: useSsl ? { rejectUnauthorized: false } : false,
});

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { config } from "./config.js";
import { errorHandler } from "./middleware/errorHandler.js";
import healthRoutes from "./routes/health.routes.js";
import authRoutes from "./routes/auth.routes.js";
import courseRoutes from "./routes/courses.routes.js";
import registrationRoutes from "./routes/registrations.routes.js";
import userRoutes from "./routes/users.routes.js";

export const app = express();

// Middleware: runs on every request, in this order
app.use(cors({ origin: config.clientUrl, credentials: true }));
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/registrations", registrationRoutes);
app.use("/api/users", userRoutes);

// Any route not matched above
app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Must be last
app.use(errorHandler);

import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import adminRoutes from "./routes/admin.js";
import { requireAuth } from "./auth/authMiddleware";

dotenv.config();

const app = express();
app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "pinnaclehr-api" });
});

// Auth routes (protected by JWT)
app.use("/auth", requireAuth, authRoutes);

// Admin routes (protected by JWT + role guards)
app.use("/admin", requireAuth, adminRoutes);

const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`pinnaclehr-api listening on :${port}`);
});


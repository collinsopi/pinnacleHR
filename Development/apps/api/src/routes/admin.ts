import { Router } from "express";
import type { Role } from "../auth/role.js";

import { requireRole } from "../auth/requireRole.js";

const router = Router();

// Example: GET /admin/overview (protected skeleton)
router.get(
  "/overview",
  requireRole(["SUPER_ADMIN" as Role, "HR_STAFF" as Role, "RECRUITER" as Role]),
  async (req, res) => {
    return res.json({ ok: true, message: "admin overview scaffold" });
  }
);

export default router;


import { Router } from "express";
import type { Request } from "express";
import "../types/express.d.ts";



import { z } from "zod";

import { prisma } from "../prisma.js";
import { signJwt } from "../auth/jwt.js";

const router = Router();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

// POST /auth/login (skeleton)
router.post("/login", async (req, res) => {
  const body = loginSchema.safeParse(req.body);
  if (!body.success)
    return res
      .status(400)
      .json({ error: "invalid_request", details: body.error.flatten() });


  // NOTE: Password verification is intentionally stubbed until bcrypt is installed.
  const user = await prisma.user.findUnique({ where: { email: body.data.email } });
  if (!user) return res.status(401).json({ error: "invalid_credentials" });

  // TODO: verify passwordHash (bcrypt)
  const token = signJwt({ sub: user.id, role: user.role, email: user.email });
  return res.json({ token });
});

// GET /auth/me
router.get("/me", async (req, res) => {
  const user = (req as Request & { user?: { id: string; email: string; role: any } }).user;

  if (!user) return res.status(401).json({ error: "unauthorized" });

  const dbUser = await prisma.user.findUnique({ where: { id: user.id } });
  if (!dbUser) return res.status(404).json({ error: "not_found" });

  return res.json({
    id: dbUser.id,
    email: dbUser.email,
    role: dbUser.role,
    fullName: (dbUser as any).fullName ?? null,
    phoneNumber: (dbUser as any).phoneNumber ?? null
  });
});


export default router;


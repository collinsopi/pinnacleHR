import type { Request, Response, NextFunction } from "express";
import type { Role } from "./role.js";


export function requireRole(allowed: Role[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user as { role?: Role } | undefined;
    if (!user?.role || !allowed.includes(user.role)) {
      return res.status(403).json({ error: "forbidden" });
    }
    next();
  };
}


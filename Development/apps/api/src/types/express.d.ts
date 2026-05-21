import "express";
import type { Role } from "../auth/role.js";


declare module "express" {
  export interface Request {
    user?: {
      id: string;
      email: string;
      role: Role;
    };
  }
}


import { PrismaClient } from "@prisma/client";

// In production, PrismaClient should be a singleton.
export const prisma = new PrismaClient();



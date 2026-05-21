// Shared role typing for JWT + RBAC.
// Keep this in code so auth middleware compiles even before Prisma client is generated.

export const ROLES = [
  "SUPER_ADMIN",
  "HR_STAFF",
  "RECRUITER",
  "EMPLOYER",
  "CANDIDATE",
  "COACH",
  "EMPLOYEE"
] as const;

export type Role = (typeof ROLES)[number];


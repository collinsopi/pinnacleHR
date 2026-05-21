import jwt from "jsonwebtoken";
import type { Role } from "./role.js";


const JWT_SECRET = process.env.JWT_SECRET || "";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

if (!JWT_SECRET) {
  // eslint-disable-next-line no-console
  console.warn("JWT_SECRET is not set; auth endpoints will fail until configured.");
}

export type JwtPayload = {
  sub: string; // user id
  role: Role;
  email: string;
};

export function signJwt(payload: JwtPayload) {
  if (!JWT_SECRET) throw new Error("JWT_SECRET is not set");
  // jsonwebtoken typings differ based on overloads; use the correct signature.
  // jsonwebtoken typings in this version are strict; cast the options.
  // jsonwebtoken typings can be overly strict; cast to the broadest acceptable types.
  const secret: jwt.Secret = JWT_SECRET as any;
  return jwt.sign(payload as any, secret, { expiresIn: JWT_EXPIRES_IN } as any);


}


export function verifyJwt(token: string): JwtPayload {
  const decoded = jwt.verify(token, JWT_SECRET) as jwt.JwtPayload & {
    sub: string;
    role: Role;
    email: string;
  };

  return {
    sub: decoded.sub,
    role: decoded.role,
    email: decoded.email
  };
}


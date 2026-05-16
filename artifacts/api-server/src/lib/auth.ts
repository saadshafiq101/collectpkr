import jwt from "jsonwebtoken";

const SECRET = process.env["SESSION_SECRET"] ?? "fallback_secret";

export function signToken(payload: { userId: number; username: string }): string {
  return jwt.sign(payload, SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string): { userId: number; username: string } | null {
  try {
    return jwt.verify(token, SECRET) as { userId: number; username: string };
  } catch {
    return null;
  }
}

export function extractToken(authHeader: string | undefined): string | null {
  if (!authHeader || !authHeader.startsWith("Bearer ")) return null;
  return authHeader.slice(7);
}

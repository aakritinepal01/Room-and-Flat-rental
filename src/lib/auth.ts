import { SignJWT, jwtVerify, type JWTPayload } from "jose";
import type { Role } from "@prisma/client";

export const SESSION_COOKIE = "nivas_session";
const SESSION_ISSUER = "nivas";

export type SessionClaims = JWTPayload & {
  sub: string;
  name: string;
  email: string;
  role: Role;
  landlordStatus: "PENDING" | "APPROVED" | "REJECTED" | null;
};

function secretKey() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("JWT_SECRET must be configured with at least 32 characters.");
  }
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(
  user: { sub: string; name: string; email: string; role: Role; landlordStatus: SessionClaims["landlordStatus"] },
  rememberMe = false,
) {
  return new SignJWT({
    name: user.name,
    email: user.email,
    role: user.role,
    landlordStatus: user.landlordStatus,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.sub)
    .setIssuer(SESSION_ISSUER)
    .setIssuedAt()
    .setExpirationTime(rememberMe ? "30d" : "24h")
    .sign(secretKey());
}

export async function readSession(token: string): Promise<SessionClaims | null> {
  try {
    const { payload } = await jwtVerify(token, secretKey(), {
      issuer: SESSION_ISSUER,
      algorithms: ["HS256"],
    });
    if (
      typeof payload.sub !== "string" ||
      typeof payload.name !== "string" ||
      typeof payload.email !== "string" ||
      !["RENTER", "LANDLORD", "ADMIN"].includes(String(payload.role))
    ) {
      return null;
    }
    const landlordStatus = payload.landlordStatus;
    return {
      ...payload,
      sub: payload.sub,
      name: payload.name,
      email: payload.email,
      role: payload.role as Role,
      landlordStatus:
        landlordStatus === "PENDING" ||
        landlordStatus === "APPROVED" ||
        landlordStatus === "REJECTED"
          ? landlordStatus
          : null,
    };
  } catch {
    return null;
  }
}

export function dashboardForRole(role: Role) {
  if (role === "ADMIN") return "/admin";
  if (role === "LANDLORD") return "/landlord";
  return "/";
}

const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_MAX_ATTEMPTS = 8;
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

export function consumeLoginAttempt(key: string, now = Date.now()) {
  const current = loginAttempts.get(key);
  if (!current || current.resetAt <= now) {
    loginAttempts.set(key, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }
  if (current.count >= LOGIN_MAX_ATTEMPTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((current.resetAt - now) / 1000),
    };
  }
  current.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

export function clearLoginAttempts(key: string) {
  loginAttempts.delete(key);
}

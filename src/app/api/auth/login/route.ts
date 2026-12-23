import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import {
  clearLoginAttempts,
  consumeLoginAttempt,
  createSessionToken,
  SESSION_COOKIE,
} from "@/lib/auth";
import { loginSchema } from "@/lib/validators/auth";

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwardedFor || request.headers.get("x-real-ip") || "unknown";
  const limit = consumeLoginAttempt(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: { code: "RATE_LIMITED", message: "Too many attempts. Please wait and try again." } },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: { code: "INVALID_JSON", message: "Send a valid JSON request." } },
      { status: 400 },
    );
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: {
          code: "VALIDATION_ERROR",
          message: "Enter a valid email and password.",
          fields: parsed.error.flatten().fieldErrors,
        },
      },
      { status: 422 },
    );
  }

  const email = parsed.data.email.toLowerCase();
  try {
    const user = await db.user.findUnique({
      where: { email },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        passwordHash: true,
        landlordProfile: { select: { status: true } },
      },
    });
    if (!user || !(await bcrypt.compare(parsed.data.password, user.passwordHash))) {
      return NextResponse.json(
        { error: { code: "INVALID_CREDENTIALS", message: "Email or password is incorrect." } },
        { status: 401 },
      );
    }
    if (!user.isActive) {
      return NextResponse.json(
        { error: { code: "ACCOUNT_INACTIVE", message: "This account is inactive. Contact support for help." } },
        { status: 403 },
      );
    }

    clearLoginAttempts(ip);
    const landlordStatus = user.landlordProfile?.status ?? null;
    const token = await createSessionToken(
      {
        sub: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        landlordStatus,
      },
      parsed.data.rememberMe,
    );
    const response = NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        landlordStatus,
      },
    });
    response.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: parsed.data.rememberMe ? 30 * 24 * 60 * 60 : 24 * 60 * 60,
    });
    return response;
  } catch {
    return NextResponse.json(
      { error: { code: "LOGIN_FAILED", message: "We could not sign you in right now." } },
      { status: 500 },
    );
  }
}

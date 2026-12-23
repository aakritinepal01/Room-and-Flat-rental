import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { Role, ApprovalStatus } from "@prisma/client";
import { ZodError } from "zod";
import { db } from "@/lib/db";
import { createSessionToken, SESSION_COOKIE } from "@/lib/auth";
import { registerSchema } from "@/lib/validators/auth";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: { code: "INVALID_JSON", message: "Send a valid JSON request." } },
      { status: 400 },
    );
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: {
          code: "VALIDATION_ERROR",
          message: "Check the highlighted fields and try again.",
          fields: parsed.error.flatten().fieldErrors,
        },
      },
      { status: 422 },
    );
  }

  const { name, email, phone, password, role } = parsed.data;
  const normalizedEmail = email.toLowerCase();

  try {
    const existing = await db.user.findUnique({ where: { email: normalizedEmail }, select: { id: true } });
    if (existing) {
      return NextResponse.json(
        { error: { code: "EMAIL_TAKEN", message: "An account already uses this email." } },
        { status: 409 },
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await db.user.create({
      data: {
        name,
        email: normalizedEmail,
        phone: phone?.trim() || null,
        passwordHash,
        role: role === "LANDLORD" ? Role.LANDLORD : Role.RENTER,
        ...(role === "LANDLORD"
          ? { landlordProfile: { create: { status: ApprovalStatus.PENDING } } }
          : {}),
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        landlordProfile: { select: { status: true } },
      },
    });

    const token = await createSessionToken({
      sub: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      landlordStatus: user.landlordProfile?.status ?? null,
    });
    const response = NextResponse.json(
      {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          landlordStatus: user.landlordProfile?.status ?? null,
        },
      },
      { status: 201 },
    );
    response.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 24 * 60 * 60,
    });
    return response;
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Check your details and try again." } },
        { status: 422 },
      );
    }
    if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
      return NextResponse.json(
        { error: { code: "EMAIL_TAKEN", message: "An account already uses this email." } },
        { status: 409 },
      );
    }
    return NextResponse.json(
      { error: { code: "REGISTRATION_FAILED", message: "We could not create your account right now." } },
      { status: 500 },
    );
  }
}

import { NextResponse, type NextRequest } from "next/server";
import { dashboardForRole, readSession, SESSION_COOKIE } from "@/lib/auth";

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = token ? await readSession(token) : null;
  const isAuthPage = path === "/login" || path === "/register";

  if (isAuthPage && session) {
    return NextResponse.redirect(new URL(dashboardForRole(session.role), request.url));
  }

  const requiredRole = path.startsWith("/admin")
    ? "ADMIN"
    : path.startsWith("/landlord")
      ? "LANDLORD"
      : path.startsWith("/renter")
        ? "RENTER"
        : null;

  if (!requiredRole) return NextResponse.next();
  if (!session) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", path);
    return NextResponse.redirect(loginUrl);
  }
  if (session.role !== requiredRole) {
    return NextResponse.redirect(new URL(dashboardForRole(session.role), request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};

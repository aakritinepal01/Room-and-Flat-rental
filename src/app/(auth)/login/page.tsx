import { AuthShell } from "@/components/forms/auth-shell";
import { LoginForm } from "@/components/forms/login-form";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { dashboardForRole, readSession, SESSION_COOKIE } from "@/lib/auth";

export default async function LoginPage() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = token ? await readSession(token) : null;
  if (session) redirect(dashboardForRole(session.role));

  return (
    <AuthShell activeTab="login">
      <LoginForm />
    </AuthShell>
  );
}

import { AuthShell } from "@/components/forms/auth-shell";
import { RegisterForm } from "@/components/forms/register-form";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string }>;
}) {
  const params = await searchParams;
  const initialRole = params.role?.toUpperCase() === "LANDLORD" ? "LANDLORD" : "RENTER";
  return (
    <AuthShell activeTab="register">
      <RegisterForm initialRole={initialRole} />
    </AuthShell>
  );
}

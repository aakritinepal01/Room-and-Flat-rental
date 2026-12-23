"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Eye, EyeOff, ShoppingBag, Building2 } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { registerSchema, type RegisterInput } from "@/lib/validators/auth";

type AccountRole = "RENTER" | "LANDLORD";
type ApiError = { error?: { code?: string; message?: string; fields?: Record<string, string[]> } };

export function RegisterForm({ initialRole }: { initialRole: AccountRole }) {
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");
  const [termsChecked, setTermsChecked] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    control,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: initialRole, phone: "", termsAccepted: false },
  });

  const role     = useWatch({ control, name: "role" });
  const password = useWatch({ control, name: "password", defaultValue: "" });

  // Mirror password → confirmPassword so schema passes without a second field
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue("confirmPassword", e.target.value, { shouldValidate: false });
  };

  const checks   = [password.length >= 8, /[A-Za-z]/.test(password), /[0-9]/.test(password)];
  const strength = checks.filter(Boolean).length;
  const barColor =
    strength === 3 ? "#22c55e" : strength === 2 ? "#facc15" : strength === 1 ? "#f87171" : "";

  async function onSubmit(values: RegisterInput) {
    setServerError("");
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await res.json()) as ApiError & {
        user?: { role: AccountRole | "ADMIN"; landlordStatus: string | null };
      };
      if (!res.ok || !result.user) {
        if (result.error?.fields) {
          for (const [field, messages] of Object.entries(result.error.fields)) {
            if (messages?.[0]) setError(field as FieldPath<RegisterInput>, { message: messages[0] });
          }
        }
        setServerError(result.error?.message ?? "We could not create your account. Please try again.");
        return;
      }
      if (result.user.role === "LANDLORD") router.push("/landlord?approval=pending");
      else router.push("/");
      window.dispatchEvent(new Event("nivas:auth-change"));
      router.refresh();
    } catch {
      setServerError("We could not reach Nivas. Check your connection and try again.");
    }
  }

  const inp =
    "w-full rounded-xl border border-brown-tan/60 bg-white px-4 py-3 text-sm text-brown-dark outline-none placeholder:text-[#b0a098] transition focus:border-[#C85A32] focus:ring-2 focus:ring-[#C85A32]/15";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {serverError && <Alert>{serverError}</Alert>}

      {/* Title */}
      <div>
        <h1 className="font-serif text-[1.6rem] font-bold text-brown-dark">Create your account</h1>
      </div>

      {/* Role cards */}
      <div>
        <p className="mb-2 text-sm font-semibold text-brown-dark">I want to</p>
        <div className="grid grid-cols-2 gap-3">

          {/* Rent a room */}
          <label
            className="relative cursor-pointer rounded-2xl border-2 p-4 transition"
            style={{
              borderColor: role === "RENTER" ? "#C85A32" : "#e8d5c4",
              backgroundColor: role === "RENTER" ? "#fff3ee" : "#fff",
            }}
          >
            <input type="radio" value="RENTER" {...register("role")} className="sr-only" />
            {role === "RENTER" && (
              <span className="absolute right-3 top-3 grid size-5 place-items-center rounded-full text-white" style={{ backgroundColor: "#C85A32" }}>
                <CheckCircle2 size={12} />
              </span>
            )}
            <span className="mb-2 grid size-8 place-items-center rounded-lg text-[#C85A32]" style={{ backgroundColor: "#fff0eb" }}>
              <ShoppingBag size={15} />
            </span>
            <p className="text-sm font-bold text-brown-dark">Rent a room</p>
            <p className="mt-0.5 text-xs text-brown-muted">Tourist, student or worker</p>
          </label>

          {/* List my rooms */}
          <label
            className="relative cursor-pointer rounded-2xl border-2 p-4 transition"
            style={{
              borderColor: role === "LANDLORD" ? "#C85A32" : "#e8d5c4",
              backgroundColor: role === "LANDLORD" ? "#fff3ee" : "#fff",
            }}
          >
            <input type="radio" value="LANDLORD" {...register("role")} className="sr-only" />
            {role === "LANDLORD" && (
              <span className="absolute right-3 top-3 grid size-5 place-items-center rounded-full text-white" style={{ backgroundColor: "#C85A32" }}>
                <CheckCircle2 size={12} />
              </span>
            )}
            <span className="mb-2 grid size-8 place-items-center rounded-lg text-[#C85A32]" style={{ backgroundColor: "#fff0eb" }}>
              <Building2 size={15} />
            </span>
            <p className="text-sm font-bold text-brown-dark">List my rooms</p>
            <p className="mt-0.5 text-xs text-brown-muted">Landlord · needs verification</p>
          </label>
        </div>
        {errors.role && <p className="mt-1 text-xs text-brown-error">{errors.role.message}</p>}
      </div>

      {/* Full name */}
      <div>
        <label htmlFor="reg-name" className="mb-1.5 block text-sm font-semibold text-brown-dark">Full name</label>
        <input id="reg-name" {...register("name")} autoComplete="name" placeholder="e.g. Anil Shrestha" className={inp} />
        {errors.name && <p className="mt-1 text-xs text-brown-error">{errors.name.message}</p>}
      </div>

      {/* Email + Phone */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="reg-email" className="mb-1.5 block text-sm font-semibold text-brown-dark">Email</label>
          <input id="reg-email" {...register("email")} type="email" autoComplete="email" placeholder="you@example.com" className={inp} />
          {errors.email && <p className="mt-1 text-xs text-brown-error">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="reg-phone" className="mb-1.5 block text-sm font-semibold text-brown-dark">Phone</label>
          <div className="flex overflow-hidden rounded-xl border border-brown-tan/60 bg-white focus-within:border-[#C85A32] focus-within:ring-2 focus-within:ring-[#C85A32]/15">
            <span className="flex items-center border-r border-brown-tan/40 px-3 text-sm text-brown-muted">+977</span>
            <input id="reg-phone" {...register("phone")} type="tel" autoComplete="tel" placeholder="98XXXXXXXX"
              className="w-full bg-transparent px-3 py-3 text-sm text-brown-dark outline-none placeholder:text-[#b0a098]" />
          </div>
          {errors.phone && <p className="mt-1 text-xs text-brown-error">{errors.phone.message}</p>}
        </div>
      </div>

      {/* Password */}
      <div>
        <label htmlFor="reg-password" className="mb-1.5 block text-sm font-semibold text-brown-dark">Password</label>
        <div className="relative">
          <input
            id="reg-password"
            {...register("password", {
              onChange: handlePasswordChange,
            })}
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="password123"
            className={inp}
          />
          <button type="button" onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-brown-muted hover:text-brown-dark">
            {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>

        {/* 3-segment strength bar */}
        <div className="mt-2 flex gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-1.5 flex-1 rounded-full transition-all"
              style={{ backgroundColor: i < strength ? barColor : "#e8d5c4" }}
            />
          ))}
        </div>
        <p className="mt-1 text-xs text-brown-muted">
          {strength === 3
            ? "Strong password. Use 8+ characters with a number."
            : "Use 8+ characters with a number."}
        </p>
        {errors.password && <p className="mt-1 text-xs text-brown-error">{errors.password.message}</p>}

        {/* hidden confirmPassword field */}
        <input type="hidden" {...register("confirmPassword")} />
      </div>

      {/* Terms checkbox — single clean circular checkbox */}
      <label className="flex cursor-pointer items-start gap-2.5">
        <div className="relative mt-0.5 shrink-0 size-5">
          <input
            {...register("termsAccepted")}
            id="terms"
            type="checkbox"
            className="sr-only"
            onChange={(e) => setTermsChecked(e.target.checked)}
          />
          {/* circle background */}
          <div
            className="size-5 rounded-full border-2 transition-colors"
            style={{
              borderColor: termsChecked ? "#C85A32" : "#d9b99b",
              backgroundColor: termsChecked ? "#C85A32" : "transparent",
            }}
          />
          {/* checkmark — only shown when checked */}
          {termsChecked && (
            <svg
              className="pointer-events-none absolute inset-0 m-auto"
              width="10" height="8" viewBox="0 0 10 8"
              fill="none" stroke="white" strokeWidth="2.2"
              strokeLinecap="round" strokeLinejoin="round"
            >
              <polyline points="1,4 3.5,6.5 9,1" />
            </svg>
          )}
        </div>
        <span className="text-sm text-brown-muted">
          I agree to the{" "}
          <Link href="/terms" className="font-semibold hover:underline" style={{ color: "#C85A32" }}>Terms of Service</Link>
          {" "}and{" "}
          <Link href="/privacy" className="font-semibold hover:underline" style={{ color: "#C85A32" }}>Privacy Policy</Link>.
        </span>
      </label>
      {errors.termsAccepted && <p className="text-xs text-brown-error">{errors.termsAccepted.message}</p>}

      {/* Create account button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full py-3.5 text-sm font-semibold text-white transition disabled:opacity-60"
        style={{ backgroundColor: "#C85A32" }}
        onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#a84828")}
        onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#C85A32")}
      >
        {isSubmitting ? "Creating account…" : "Create account"}
      </button>

      {/* Divider */}
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-brown-tan/40" />
        <span className="text-xs text-brown-muted">or</span>
        <div className="h-px flex-1 bg-brown-tan/40" />
      </div>

      {/* Continue with Google */}
      <button type="button"
        className="flex w-full items-center justify-center gap-2.5 rounded-full border border-brown-tan/60 bg-white py-3.5 text-sm font-semibold text-brown-dark transition hover:bg-brown-cream/60">
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
        Continue with Google
      </button>

      {/* Already have account */}
      <p className="pb-2 text-center text-sm text-brown-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-bold hover:underline" style={{ color: "#C85A32" }}>Log in</Link>
      </p>
    </form>
  );
}

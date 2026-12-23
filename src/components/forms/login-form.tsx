"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { loginSchema, type LoginInput } from "@/lib/validators/auth";
import type { z } from "zod";

type ApiError = { error?: { code?: string; message?: string; fields?: Record<string, string[]> } };

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<z.input<typeof loginSchema>, unknown, LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { rememberMe: false },
  });

  async function onSubmit(values: LoginInput) {
    setServerError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await res.json()) as ApiError & {
        user?: { role: "RENTER" | "LANDLORD" | "ADMIN"; landlordStatus: string | null };
      };
      if (!res.ok || !result.user) {
        if (result.error?.fields) {
          for (const [field, messages] of Object.entries(result.error.fields)) {
            if (messages?.[0]) setError(field as FieldPath<LoginInput>, { message: messages[0] });
          }
        }
        setServerError(result.error?.message ?? "We could not sign you in. Please try again.");
        return;
      }
      if (result.user.role === "ADMIN") router.push("/admin");
      else if (result.user.role === "LANDLORD") router.push("/landlord");
      else router.push("/");
      window.dispatchEvent(new Event("nivas:auth-change"));
      router.refresh();
    } catch {
      setServerError("We could not reach Nivas. Check your connection and try again.");
    }
  }

  const inputCls =
    "w-full rounded-xl border border-brown-tan/60 bg-white px-4 py-3 text-sm text-brown-dark outline-none placeholder:text-brown-muted/60 transition focus:border-brown-primary focus:ring-2 focus:ring-brown-primary/15";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {serverError && <Alert>{serverError}</Alert>}

      {/* Title */}
      <div>
        <h1 className="font-serif text-2xl font-bold text-brown-dark">Welcome back</h1>
        <p className="mt-1 text-sm text-brown-muted">Sign in to continue to Nivas.</p>
      </div>

      {/* Email */}
      <div>
        <label htmlFor="login-email" className="mb-1.5 block text-sm font-semibold text-brown-dark">Email</label>
        <input
          id="login-email"
          {...register("email")}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          className={inputCls}
        />
        {errors.email && <p className="mt-1 text-xs text-brown-error">{errors.email.message}</p>}
      </div>

      {/* Password */}
      <div>
        <label htmlFor="login-password" className="mb-1.5 block text-sm font-semibold text-brown-dark">Password</label>
        <div className="relative">
          <input
            id="login-password"
            {...register("password")}
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Your password"
            className={inputCls}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-brown-muted hover:text-brown-dark"
          >
            {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>
        {errors.password && <p className="mt-1 text-xs text-brown-error">{errors.password.message}</p>}
      </div>

      {/* Remember me */}
      <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-brown-muted">
        <input {...register("rememberMe")} type="checkbox" className="size-4 rounded border-brown-tan accent-brown-primary" />
        Remember me
      </label>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full py-3.5 text-sm font-semibold text-white transition disabled:opacity-60"
        style={{ backgroundColor: "#C85A32" }}
        onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#a84828")}
        onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#C85A32")}
      >
        {isSubmitting ? "Signing in…" : "Sign in"}
      </button>

      {/* Divider */}
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-brown-tan/40" />
        <span className="text-xs text-brown-muted">or</span>
        <div className="h-px flex-1 bg-brown-tan/40" />
      </div>

      {/* Continue with Google */}
      <button
        type="button"
        className="flex w-full items-center justify-center gap-2.5 rounded-full border border-brown-tan/60 bg-white py-3.5 text-sm font-semibold text-brown-dark transition hover:bg-brown-cream/60"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
        Continue with Google
      </button>

      {/* Bottom link */}
      <p className="text-center text-sm text-brown-muted">
        New to Nivas?{" "}
        <Link href="/register" className="font-bold text-brown-primary hover:underline">Sign up</Link>
      </p>
    </form>
  );
}

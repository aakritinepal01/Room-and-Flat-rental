import type { ReactNode } from "react";

export function Alert({ children, variant = "error" }: { children: ReactNode; variant?: "error" | "success" | "info" }) {
  const styles = {
    error: "border-brown-error/25 bg-red-50 text-brown-error",
    success: "border-brown-success/25 bg-green-50 text-brown-success",
    info: "border-brown-mid/25 bg-brown-cream text-brown-dark",
  };
  return (
    <p role={variant === "error" ? "alert" : "status"} aria-live="polite" className={`rounded-xl border px-4 py-3 text-sm leading-6 ${styles[variant]}`}>
      {children}
    </p>
  );
}

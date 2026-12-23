import type { HTMLAttributes, ReactNode } from "react";

export function Card({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement> & { children: ReactNode }) {
  return (
    <div
      className={`rounded-2xl border border-brown-tan/50 bg-warm-white shadow-brown ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

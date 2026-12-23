import type { HTMLAttributes, ReactNode } from "react";

export function Badge({ children, className = "", ...props }: HTMLAttributes<HTMLSpanElement> & { children: ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full bg-brown-tan/35 px-3 py-1 text-xs font-semibold text-brown-dark ${className}`} {...props}>
      {children}
    </span>
  );
}

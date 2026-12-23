import { forwardRef, type SelectHTMLAttributes } from "react";

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  function Select({ className = "", children, ...props }, ref) {
    return (
      <select
        ref={ref}
        className={`block min-h-12 w-full rounded-xl border border-brown-tan/80 bg-warm-white px-4 text-sm text-brown-text outline-none transition focus:border-brown-mid focus:ring-4 focus:ring-brown-mid/15 ${className}`}
        {...props}
      >
        {children}
      </select>
    );
  },
);

import { forwardRef, type InputHTMLAttributes } from "react";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className = "", ...props }, ref) {
    return (
      <input
        ref={ref}
        className={`block min-h-12 w-full rounded-xl border border-brown-tan/80 bg-warm-white px-4 text-sm text-brown-text outline-none transition placeholder:text-brown-muted focus:border-brown-mid focus:ring-4 focus:ring-brown-mid/15 ${className}`}
        {...props}
      />
    );
  },
);

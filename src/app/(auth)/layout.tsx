"use client";

import { useEffect } from "react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Hide the root navbar and footer for auth pages
    document.body.setAttribute("data-auth", "true");
    return () => document.body.removeAttribute("data-auth");
  }, []);

  return <>{children}</>;
}

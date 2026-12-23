"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { House, Menu, X, ChevronDown, LogOut } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

type CurrentUser = {
  id: string;
  name: string;
  email: string;
  role: "RENTER" | "LANDLORD" | "ADMIN";
  landlordStatus: "PENDING" | "APPROVED" | "REJECTED" | null;
};

function dashboardPath(role: CurrentUser["role"]) {
  if (role === "ADMIN") return "/admin";
  if (role === "LANDLORD") return "/landlord";
  return "/renter";
}

export function Navbar() {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountLoaded, setAccountLoaded] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    let active = true;
    const loadUser = () =>
      fetch("/api/auth/me", { cache: "no-store" })
        .then(async (r) => (r.ok ? r.json() : null))
        .then((res) => { if (active) setUser(res?.user ?? null); })
        .catch(() => { if (active) setUser(null); })
        .finally(() => { if (active) setAccountLoaded(true); });
    loadUser();
    window.addEventListener("nivas:auth-change", loadUser);
    return () => { active = false; window.removeEventListener("nivas:auth-change", loadUser); };
  }, []);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setMenuOpen(false);
    router.push("/");
    router.refresh();
  }

  function navCls(href: string) {
    const active = pathname === href || (href !== "/" && href !== "/register" && pathname.startsWith(href));
    return [
      "relative inline-flex min-h-10 items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-brown-dark transition hover:bg-brown-tan/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brown-mid",
      active
        ? "after:absolute after:bottom-0.5 after:left-3 after:right-3 after:h-[2px] after:rounded-full after:bg-brown-primary"
        : "",
    ].join(" ");
  }

  const navLinks = (
    <>
      <Link onClick={() => setMenuOpen(false)} href="/"                       className={navCls("/")}>Home</Link>
      <Link onClick={() => setMenuOpen(false)} href="/listings"               className={navCls("/listings")}>Explore</Link>
      <Link onClick={() => setMenuOpen(false)} href="/roommates"              className={navCls("/roommates")}>Room Mates</Link>
      <Link onClick={() => setMenuOpen(false)} href="/register?role=LANDLORD" className={navCls("/register?role=LANDLORD")}>List your room</Link>
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-brown-tan/50 bg-white/95 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex min-h-[64px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-7 lg:px-8"
      >
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Nivas home">
          <span className="grid size-9 place-items-center rounded-xl bg-brown-primary text-white">
            <House size={17} strokeWidth={2.3} />
          </span>
          <span className="font-serif text-[1.4rem] font-bold tracking-tight text-brown-dark">Nivas</span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden items-center gap-0.5 lg:flex">{navLinks}</div>

        {/* Desktop auth */}
        <div className="hidden items-center gap-2 lg:flex">
          {user ? (
            <details className="relative">
              <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-xl border border-brown-tan/60 bg-white px-4 text-sm font-semibold text-brown-dark hover:border-brown-mid">
                <span className="grid size-7 place-items-center rounded-full bg-brown-tan/40 text-xs font-bold text-brown-dark">
                  {user.name.trim()[0].toUpperCase()}
                </span>
                <span className="max-w-32 truncate">{user.name}</span>
                <ChevronDown size={15} />
              </summary>
              <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-brown-tan/50 bg-white p-2 shadow-brown-lg">
                <p className="truncate px-3 py-2 text-xs text-brown-muted">{user.email}</p>
                <Link className="dropdown-item" href={dashboardPath(user.role)}>Dashboard</Link>
                {user.role === "LANDLORD" && user.landlordStatus === "PENDING" && (
                  <p className="px-3 py-2 text-xs text-brown-muted">Approval pending</p>
                )}
                <button type="button" onClick={logout} className="dropdown-item w-full text-left text-brown-error">
                  <LogOut size={15} /> Sign out
                </button>
              </div>
            </details>
          ) : accountLoaded ? (
            <>
              {/* Log in — plain text link style */}
              <Link
                href="/login"
                className="inline-flex h-9 items-center px-4 text-sm font-semibold text-brown-dark hover:text-brown-primary"
              >
                Log in
              </Link>
              {/* Sign up — solid #C85A32 pill */}
              <Link
                href="/register"
                className="inline-flex h-9 items-center rounded-lg px-5 text-sm font-semibold text-white transition"
                style={{ backgroundColor: "#C85A32" }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#a84828")}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#C85A32")}
              >
                Sign up
              </Link>
            </>
          ) : (
            <span aria-hidden className="h-9 w-36 animate-pulse rounded-lg bg-brown-tan/30" />
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
          className="grid size-10 place-items-center rounded-xl text-brown-dark hover:bg-brown-tan/30 lg:hidden"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="border-t border-brown-tan/40 bg-white px-4 pb-5 pt-2 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks}
            {user ? (
              <>
                <Link href={dashboardPath(user.role)} onClick={() => setMenuOpen(false)} className="nav-link">Dashboard</Link>
                <button onClick={logout} className="nav-link text-left text-brown-error"><LogOut size={15} /> Sign out</button>
              </>
            ) : accountLoaded && (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link href="/login" className="flex h-10 items-center justify-center rounded-xl border border-brown-tan/60 text-sm font-semibold text-brown-dark">Log in</Link>
                <Link href="/register" className="flex h-10 items-center justify-center rounded-xl px-4 text-sm font-semibold text-white transition"
                  style={{ backgroundColor: "#C85A32" }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#a84828")}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#C85A32")}
                >Sign up</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

import Link from "next/link";
import { ArrowLeft, BadgeCheck, CalendarCheck, FileText, House } from "lucide-react";

export function AuthShell({
  children,
  activeTab,
}: {
  children: React.ReactNode;
  activeTab: "login" | "register";
}) {
  return (
    <div className="flex h-screen overflow-hidden">

      {/* ── LEFT PANEL ── fixed, full height, #C85A32 ── */}
      <div
        className="relative hidden w-[46%] shrink-0 flex-col justify-between overflow-hidden p-10 lg:flex xl:p-14"
        style={{ backgroundColor: "#C85A32" }}
      >
        {/* decorative circles */}
        <div aria-hidden className="absolute -right-28 -top-28 size-96 rounded-full bg-white/10" />
        <div aria-hidden className="absolute -right-8 top-28 size-56 rounded-full bg-white/[0.07]" />
        <div aria-hidden className="absolute -bottom-24 -left-20 size-80 rounded-full bg-black/10" />

        {/* Logo */}
        <Link href="/" className="relative inline-flex w-fit items-center gap-2.5">
          <span className="grid size-10 place-items-center rounded-2xl bg-white/20 text-white">
            <House size={19} strokeWidth={2.2} />
          </span>
          <span className="font-serif text-2xl font-bold text-white">Nivas</span>
        </Link>

        {/* Headline + trust points */}
        <div className="relative">
          <h2 className="font-serif text-5xl font-bold leading-[1.1] text-white xl:text-[3.4rem]">
            Search smart.<br />
            Rent safe.<br />
            Live well.
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/80">
            Join thousands of renters and landlords across Nepal who rent
            with confidence.
          </p>
          <ul className="mt-7 space-y-4">
            {[
              { icon: BadgeCheck,    text: "Every landlord is verified by our team" },
              { icon: CalendarCheck, text: "Confirmed dates can never be double booked" },
              { icon: FileText,      text: "Clear digital rental agreements" },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-white/90">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/15">
                  <Icon size={15} />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        {/* Testimonial card */}
        <div className="relative rounded-2xl bg-white/15 p-5 backdrop-blur-sm">
          <p className="text-sm leading-6 text-white/90">
            &ldquo;I found a verified room near campus in Pokhara in one evening.
            The agreement made everything clear.&rdquo;
          </p>
          <div className="mt-4 flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-white/25 text-sm font-bold text-white">
              A
            </span>
            <div>
              <p className="text-sm font-semibold text-white">Anjali Rai</p>
              <p className="text-xs text-white/70">Student, Pokhara</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL ── scrollable ── */}
      <div className="flex flex-1 flex-col overflow-y-auto bg-[#fff8f4]">

        {/* Back to home — top right */}
        <div className="flex shrink-0 justify-end px-8 pt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brown-muted transition hover:text-brown-primary"
          >
            <ArrowLeft size={14} />
            Back to home
          </Link>
        </div>

        {/* Centered form */}
        <div className="flex flex-1 flex-col items-center justify-center px-6 py-6 sm:px-10">
          <div className="w-full max-w-[460px]">

            {/* Sign up / Log in pill toggle */}
            <div className="mb-7 flex rounded-full border border-brown-tan/40 bg-white p-1 shadow-sm">
              <Link
                href="/register"
                className={`flex-1 rounded-full py-2.5 text-center text-sm font-semibold transition ${
                  activeTab === "register"
                    ? "shadow-sm text-white"
                    : "text-brown-muted hover:text-brown-dark"
                }`}
                style={activeTab === "register" ? { backgroundColor: "#C85A32" } : {}}
              >
                Sign up
              </Link>
              <Link
                href="/login"
                className={`flex-1 rounded-full py-2.5 text-center text-sm font-semibold transition ${
                  activeTab === "login"
                    ? "shadow-sm text-white"
                    : "text-brown-muted hover:text-brown-dark"
                }`}
                style={activeTab === "login" ? { backgroundColor: "#C85A32" } : {}}
              >
                Log in
              </Link>
            </div>

            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

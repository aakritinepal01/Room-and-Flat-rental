import Link from "next/link";
import { House } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer style={{ backgroundColor: "#2b1a10" }} className="text-brown-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:px-10">

        {/* Brand col */}
        <div>
          <Link href="/" className="inline-flex items-center gap-2 font-serif text-xl font-semibold text-white">
            <span className="grid size-8 place-items-center rounded-xl bg-brown-primary text-white">
              <House size={15} />
            </span>
            {siteConfig.name}
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/60">
            Find unique homes and flats for less for houses, rooms, sharing spaces in Nepal.
          </p>
        </div>

        {/* Renters */}
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-white">Renters</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/60">
            <Link href="/listings"  className="footer-link">Explore rooms</Link>
            <Link href="/register"  className="footer-link">#Roommates</Link>
            <Link href="/#how"      className="footer-link">How it works</Link>
            <Link href="/listings"  className="footer-link">Pricing</Link>
          </div>
        </div>

        {/* Landlords */}
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-white">Landlords</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/60">
            <Link href="/register?role=LANDLORD" className="footer-link">List you room</Link>
            <Link href="/register?role=LANDLORD" className="footer-link">List landlord</Link>
            <Link href="/landlord"               className="footer-link">dashboard</Link>
            <Link href="/register?role=LANDLORD" className="footer-link">Premium</Link>
          </div>
        </div>

        {/* Support */}
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-white">Support</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/60">
            <Link href="/#how" className="footer-link">Help centre</Link>
            <Link href="/#how" className="footer-link">Safety tips</Link>
            <Link href="/#how" className="footer-link">Terms &amp; privacy</Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-white/40 sm:px-8 lg:px-10">
          © {new Date().getFullYear()} Nivas Rentals Pvt. Ltd · Incorporated in Alipore · Payments are secured and encrypted.
        </p>
      </div>
    </footer>
  );
}

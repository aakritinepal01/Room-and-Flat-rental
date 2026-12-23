import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  CreditCard,
  FileText,
  MapPin,
  MessageSquare,
  Search,
  ShieldCheck,
  Star,
} from "lucide-react";
import { ListingSearch } from "@/components/forms/listing-search";
import { FeaturedRooms } from "@/components/listings/FeaturedRooms";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Nivas | Find a trusted room in Nepal",
  description:
    "Browse rooms and flats in Nepal, meet verified landlords directly, and find a place that fits your plans.",
};

/* ─── data ─────────────────────────────────────────────────────── */

const cities = [
  { name: "Kathmandu", label: "375+ Rooms · Apartment · 1-BHK" },
  { name: "Pokhara",   label: "140+ Lakeside · Cozy room · Large room" },
  { name: "Lalitpur",  label: "98+ Apartment · Commercial · 1-BHK" },
  { name: "Dharan",    label: "72+ Namaste · Commercial · Budget" },
];

const cityCategories = ["Deluxe", "Boutique", "Dormitory", "School"];

const howSteps = [
  { step: "01", icon: Search,      title: "Search",  detail: "Filter by city, budget and location. Narrowing one availability." },
  { step: "02", icon: MessageSquare, title: "Request", detail: "Send the room enquire with your landlord. Usually by its same as hire." },
  { step: "03", icon: FileText,    title: "Agree",   detail: "Nivas ensures a quick 4 step digitally based e-signed agreement document." },
  { step: "04", icon: CreditCard,  title: "Pay",     detail: "Pay via online with iPay or Khalti and get a final payment invoice." },
];

const trustFeatures = [
  { icon: BadgeCheck, title: "Verified landlords", detail: "Create a listing and every landlord passes an existing genuine voi." },
  { icon: ShieldCheck, title: "No double booking", detail: "Confirmed spaces and collect room is put in a secure so no one is ever double booked." },
  { icon: Star, title: "Honest reviews", detail: "Only guests who complete a stay can leave verified reviews." },
];

const roommateProfiles = [
  { name: "Ella Gurung",   sub: "Pokhara · 2/5/2025 · 7bt/room · Tidy/room",    pct: 92, init: "EG", bg: "bg-orange-100", fg: "text-orange-700" },
  { name: "Anil Shrestha", sub: "Pokhara · 2/5/2025 · 7bt/room · 7bt/room",     pct: 86, init: "AS", bg: "bg-sky-100",    fg: "text-sky-700" },
  { name: "Priya Karki",   sub: "Butwal · 8/4/2025 · 5bt/room · 5bt/room",      pct: 73, init: "PK", bg: "bg-green-100",  fg: "text-green-700" },
];

/* ─── page ──────────────────────────────────────────────────────── */

export default function HomePage() {
  return (
    <div className="bg-brown-cream">

      {/* ══ HERO ════════════════════════════════════════════════════ */}
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-7 lg:px-8">
        <div className="grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr]">

          {/* ── left copy ── */}
          <div>
            {/* pill badge */}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brown-tan bg-white px-3 py-1 text-xs font-semibold text-brown-muted">
              <MapPin size={12} className="text-brown-primary" />
              Verified locations across Nepal
            </span>

            {/* headline */}
            <h1 className="mt-5 font-serif text-[2.6rem] font-bold leading-[1.1] tracking-tight text-brown-dark sm:text-5xl lg:text-[3.2rem]">
              Search smart.<br />
              <span className="text-brown-primary">Rent safe.</span><br />
              Live well.
            </h1>

            <p className="mt-4 max-w-md text-sm leading-7 text-brown-muted sm:text-base">
              Rooms and flats for a weekend in Pokhara or a year of study in
              Kathmandu. Every landlord is checked, every claim is protected.
            </p>

            {/* trust badges */}
            <div className="mt-5 flex flex-wrap gap-5">
              {["No double booking", "Written rent agreements", "Real reviews"].map((t) => (
                <span key={t} className="flex items-center gap-1.5 text-sm font-medium text-brown-dark">
                  <CheckCircle2 size={15} className="shrink-0 text-brown-success" />
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* ── right photo ── */}
          <div className="relative hidden lg:block">
            <div className="relative h-[300px] w-full overflow-hidden rounded-3xl shadow-brown-lg">
              <Image
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&auto=format&fit=crop"
                alt="Comfortable furnished room"
                fill
                className="object-cover"
                priority
                unoptimized
              />
            </div>
            {/* floating card */}
            <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-brown-tan/60 bg-white px-4 py-3 shadow-brown-lg">
              <span className="grid size-9 place-items-center rounded-xl bg-brown-primary/10 text-brown-primary">
                <BadgeCheck size={18} />
              </span>
              <div>
                <p className="text-sm font-bold text-brown-dark">1,240+ verified landlords</p>
                <p className="text-xs text-brown-muted">approved and listed</p>
              </div>
            </div>
          </div>
        </div>

        {/* search bar */}
        <div className="mt-8">
          <ListingSearch />
        </div>
      </section>

      {/* ══ POPULAR CITIES ══════════════════════════════════════════ */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-7 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">What people are searching right now</p>
            <h2 className="section-title">Popular cities</h2>
          </div>
          <Link href="/listings" className="hidden items-center gap-1 text-sm font-semibold text-brown-primary hover:underline sm:inline-flex">
            Browse all <ArrowRight size={15} />
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {cities.map((city) => (
            <Link
              key={city.name}
              href={`/listings?city=${encodeURIComponent(city.name)}`}
              className="group relative flex min-h-[160px] flex-col justify-end overflow-hidden rounded-2xl bg-brown-dark shadow-brown transition hover:-translate-y-0.5 hover:shadow-brown-lg"
            >
              <Image
                src={getCityImage(city.name)}
                alt={city.name}
                fill
                className="object-cover opacity-60 transition duration-500 group-hover:scale-105 group-hover:opacity-70"
                unoptimized
              />
              <div className="relative z-10 p-4">
                <p className="font-serif text-lg font-bold text-white drop-shadow">{city.name}</p>
                <p className="mt-0.5 text-xs text-white/75">{city.label}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* category pills */}
        <div className="mt-3 flex flex-wrap gap-2">
          {cityCategories.map((cat, i) => (
            <button
              key={cat}
              type="button"
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                i === 0
                  ? "bg-brown-primary text-white shadow-sm"
                  : "border border-brown-tan bg-white text-brown-muted hover:border-brown-primary hover:text-brown-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ══ FEATURED PREMIUM ROOMS ══════════════════════════════════ */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-7 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Listed by approved landlords</p>
            <h2 className="section-title">Featured premium rooms</h2>
          </div>
          <Link href="/listings" className="hidden items-center gap-1 text-sm font-semibold text-brown-primary hover:underline sm:inline-flex">
            See all rooms <ArrowRight size={15} />
          </Link>
        </div>
        <FeaturedRooms />
      </section>

      {/* ══ HOW NIVAS WORKS ═════════════════════════════════════════ */}
      <section id="how" className="mx-auto mt-14 max-w-7xl px-4 sm:px-7 lg:px-8">
        <div className="text-center">
          <p className="eyebrow">Four simple steps to find your space</p>
          <h2 className="section-title">How Nivas works</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-brown-muted">
            Four clear steps from searching to staying. No agents, no guesswork at each stage.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {howSteps.map(({ step, icon: Icon, title, detail }) => (
            <div key={step} className="rounded-2xl border border-brown-tan/50 bg-white p-6 shadow-brown">
              <div className="mb-4 flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-brown-primary/10 text-brown-primary">
                  <Icon size={20} />
                </span>
                <span className="text-xs font-bold text-brown-muted">{step}</span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-brown-dark">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-brown-muted">{detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══ TRUST BANNER ════════════════════════════════════════════ */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-7 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-brown-dark px-7 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          {/* decorative rings */}
          <div aria-hidden className="absolute -right-16 -top-20 size-80 rounded-full border border-white/[0.07]" />
          <div aria-hidden className="absolute -bottom-16 right-24 size-64 rounded-full border border-white/[0.07]" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brown-primary">Built on trust</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Rent with confidence,<br />wherever you land.
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/65">
                These are the top safety benchmarks in Nivas. We designed
                everything to protect you.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              {trustFeatures.map(({ icon: Icon, title, detail }) => (
                <div key={title} className="flex gap-3">
                  <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-brown-primary/20 text-brown-primary">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white">{title}</p>
                    <p className="mt-1 text-xs leading-5 text-white/55">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ ROOMMATE FINDER ═════════════════════════════════════════ */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-7 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-brown-tan/50 bg-white shadow-brown">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr]">

            {/* left */}
            <div className="p-8 sm:p-10">
              <p className="eyebrow">For students &amp; workers</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-brown-dark sm:text-[2.1rem]">
                Find a roommate you&apos;ll actually get along with.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-6 text-brown-muted">
                Answer a short questionnaire about sleep, cleanliness, food and social. See your
                Compatibility score with each match and expected daily routines and find someone who
                feels right.
              </p>
              <ul className="mt-5 space-y-2.5">
                {["Budget transparency", "Shared food keeping agreement", "Shared responsibilities"].map((it) => (
                  <li key={it} className="flex items-center gap-2 text-sm text-brown-dark">
                    <CheckCircle2 size={14} className="shrink-0 text-brown-success" />
                    {it}
                  </li>
                ))}
              </ul>
              <ButtonLink href="/register" className="mt-7 rounded-xl bg-brown-primary px-6 text-white hover:bg-brown-dark">
                Find roommates
              </ButtonLink>
            </div>

            {/* right */}
            <div className="flex flex-col justify-center gap-3 border-t border-brown-tan/40 p-8 sm:p-10 lg:border-l lg:border-t-0">
              {roommateProfiles.map((p) => (
                <div key={p.name} className="flex items-center gap-4 rounded-2xl border border-brown-tan/40 bg-brown-cream/60 px-5 py-4">
                  <span className={`grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold ${p.bg} ${p.fg}`}>
                    {p.init}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-brown-dark">{p.name}</p>
                    <p className="truncate text-xs text-brown-muted">{p.sub}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-brown-dark">{p.pct}%</p>
                    <p className="text-xs text-brown-muted">Compatibility</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="pb-20" />
    </div>
  );
}

function getCityImage(city: string): string {
  const map: Record<string, string> = {
    Kathmandu: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop",
    Pokhara:   "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&auto=format&fit=crop",
    Lalitpur:  "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&auto=format&fit=crop",
    Dharan:    "https://images.unsplash.com/photo-1598006906695-91c93dfc2255?w=600&auto=format&fit=crop",
  };
  return map[city] ?? "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&auto=format&fit=crop";
}

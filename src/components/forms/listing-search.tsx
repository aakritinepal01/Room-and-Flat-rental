"use client";

import { useState } from "react";
import { CalendarDays, MapPin, Search } from "lucide-react";
import { useRouter } from "next/navigation";

const cities = ["Kathmandu", "Pokhara", "Lalitpur", "Bhaktapur", "Itahari", "Biratnagar", "Dharan"];
type PriceUnit = "DAY" | "WEEK" | "MONTH";
const tabs: { label: string; value: PriceUnit }[] = [
  { label: "Daily",   value: "DAY"   },
  { label: "Weekly",  value: "WEEK"  },
  { label: "Monthly", value: "MONTH" },
];

export function ListingSearch() {
  const [activeTab, setActiveTab] = useState<PriceUnit>("DAY");
  const router = useRouter();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const p = new URLSearchParams();
    const city     = fd.get("city")     as string;
    const checkIn  = fd.get("checkIn")  as string;
    const checkOut = fd.get("checkOut") as string;
    const roomType = fd.get("roomType") as string;
    if (city)     p.set("city",     city);
    if (checkIn)  p.set("checkIn",  checkIn);
    if (checkOut) p.set("checkOut", checkOut);
    if (roomType) p.set("roomType", roomType);
    p.set("priceUnit", activeTab);
    router.push(`/listings?${p.toString()}`);
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-brown-tan/40 bg-white shadow-brown-lg">

      {/* ── tab row ── */}
      <div className="flex border-b border-brown-tan/30">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            onClick={() => setActiveTab(tab.value)}
            className={`px-6 py-2.5 text-sm font-semibold transition-colors ${
              activeTab === tab.value
                ? "bg-brown-primary text-white"
                : "bg-transparent text-brown-muted hover:text-brown-dark"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── fields row ── */}
      <form onSubmit={handleSubmit} className="flex flex-col divide-y divide-brown-tan/30 sm:flex-row sm:divide-x sm:divide-y-0">

        {/* City */}
        <label className="flex flex-1 flex-col gap-1 p-4">
          <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-brown-muted">
            <MapPin size={11} className="text-brown-primary" /> City
          </span>
          <select
            name="city"
            defaultValue="Kathmandu"
            aria-label="City"
            className="w-full border-0 bg-transparent p-0 text-sm font-medium text-brown-dark outline-none"
          >
            {cities.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>

        {/* Check in */}
        <label className="flex flex-1 flex-col gap-1 p-4">
          <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-brown-muted">
            <CalendarDays size={11} className="text-brown-primary" /> Check in
          </span>
          <input
            name="checkIn"
            type="date"
            aria-label="Check-in date"
            className="w-full border-0 bg-transparent p-0 text-sm font-medium text-brown-dark outline-none"
          />
        </label>

        {/* Check out */}
        <label className="flex flex-1 flex-col gap-1 p-4">
          <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-brown-muted">
            <CalendarDays size={11} className="text-brown-primary" /> Check out
          </span>
          <input
            name="checkOut"
            type="date"
            aria-label="Check-out date"
            className="w-full border-0 bg-transparent p-0 text-sm font-medium text-brown-dark outline-none"
          />
        </label>

        {/* Room type */}
        <label className="flex flex-1 flex-col gap-1 p-4">
          <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-brown-muted">
            <Search size={11} className="text-brown-primary" /> Room type
          </span>
          <select
            name="roomType"
            defaultValue=""
            aria-label="Room type"
            className="w-full border-0 bg-transparent p-0 text-sm font-medium text-brown-dark outline-none"
          >
            <option value="">Any type</option>
            <option value="SINGLE">Single</option>
            <option value="DOUBLE">Double</option>
            <option value="FLAT">Flat</option>
            <option value="SHARED_FLAT">Shared flat</option>
          </select>
        </label>

        {/* Search button */}
        <div className="flex items-center px-4 py-3">
          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl bg-brown-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brown-dark"
          >
            <Search size={14} /> Search
          </button>
        </div>
      </form>
    </div>
  );
}

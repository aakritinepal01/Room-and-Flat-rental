import Image from "next/image";
import Link from "next/link";
import { Building2, Heart, MapPin, Star, BadgeCheck } from "lucide-react";
import { formatNpr } from "@/lib/utils";

export type RoomListing = {
  id: string;
  title: string;
  city: string;
  price: number;
  priceUnit: "DAY" | "WEEK" | "MONTH";
  roomType: "SINGLE" | "DOUBLE" | "FLAT" | "SHARED_FLAT";
  images: string[];
  avgRating: number;
  reviewCount: number;
};

const unitLabels = { DAY: "day", WEEK: "week", MONTH: "month" };
const roomTypeLabels = {
  SINGLE: "Single room",
  DOUBLE: "Double room",
  FLAT: "Flat",
  SHARED_FLAT: "Shared flat",
};

export function RoomCard({ listing }: { listing: RoomListing }) {
  return (
    <Link
      href={`/listings/${listing.id}`}
      className="group block overflow-hidden rounded-2xl border border-brown-tan/50 bg-white shadow-brown transition duration-300 hover:-translate-y-1 hover:shadow-brown-lg"
    >
      <article>
        {/* image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-brown-tan/20">
          {listing.images[0] ? (
            <Image
              src={listing.images[0]}
              alt={listing.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              unoptimized
              className="object-cover transition duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="grid h-full place-items-center text-brown-tan" aria-label="No photo">
              <Building2 size={44} strokeWidth={1.25} />
            </div>
          )}

          {/* verified badge — bottom-left in image */}
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-brown-dark shadow-sm backdrop-blur-sm">
            <BadgeCheck size={13} className="text-brown-primary" /> Verified landlord
          </span>

          {/* heart button — top-right */}
          <button
            type="button"
            aria-label="Save listing"
            className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-white/90 text-brown-muted shadow-sm backdrop-blur-sm transition hover:text-brown-primary"
          >
            <Heart size={15} />
          </button>

          {/* rating — bottom-right */}
          {listing.reviewCount > 0 && listing.avgRating > 0 && (
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-brown-dark shadow-sm backdrop-blur-sm">
              <Star size={12} fill="currentColor" className="text-brown-primary" />
              {listing.avgRating.toFixed(1)}
              <span className="font-medium text-brown-muted">({listing.reviewCount})</span>
            </span>
          )}
        </div>

        {/* body */}
        <div className="p-5">
          {/* landlord label */}
          <p className="text-xs font-semibold uppercase tracking-wide text-brown-muted">
            Verified landlord
          </p>

          {/* title */}
          <h3 className="mt-1 line-clamp-2 font-serif text-base font-semibold leading-snug text-brown-dark">
            {listing.title}
          </h3>

          {/* city */}
          <p className="mt-1 flex items-center gap-1 text-xs text-brown-muted">
            <MapPin size={12} className="text-brown-mid" />
            {listing.city}
          </p>

          {/* price row */}
          <div className="mt-4 flex items-end justify-between border-t border-brown-tan/40 pt-3">
            <div>
              <span className="text-lg font-bold text-brown-dark">{formatNpr(listing.price)}</span>
              <span className="ml-1 text-xs text-brown-muted">/ {unitLabels[listing.priceUnit]}</span>
            </div>
            <span className="text-right text-xs font-medium text-brown-muted">
              {roomTypeLabels[listing.roomType]}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

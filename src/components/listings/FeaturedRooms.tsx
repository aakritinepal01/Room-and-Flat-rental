"use client";

import { useEffect, useState } from "react";
import { RoomCard, type RoomListing } from "@/components/listings/RoomCard";
import { EmptyState } from "@/components/ui/empty-state";
import { Spinner } from "@/components/ui/spinner";
import { Alert } from "@/components/ui/alert";

export function FeaturedRooms() {
  const [listings, setListings] = useState<RoomListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetch("/api/listings/featured", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load listings");
        return (await response.json()) as { listings: RoomListing[] };
      })
      .then((result) => {
        if (mounted) setListings(result.listings);
      })
      .catch(() => {
        if (mounted) setError(true);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <div className="flex min-h-48 items-center justify-center"><Spinner label="Loading rooms" /></div>;
  if (error) return <Alert variant="info">We could not load rooms right now. Please try again shortly.</Alert>;
  if (listings.length === 0) return <EmptyState title="No rooms listed yet" description="Be the first landlord to list a room. Your listing will be reviewed before it goes public." actionHref="/register?role=LANDLORD" actionLabel="List your room" />;

  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{listings.map((listing) => <RoomCard key={listing.id} listing={listing} />)}</div>;
}

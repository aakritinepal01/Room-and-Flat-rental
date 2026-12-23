import { EmptyState } from "@/components/ui/empty-state";

export function EmptyListings({
  title = "No rooms listed yet",
  description = "There are no rooms matching this search. Be the first landlord to list a room.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <EmptyState
      title={title}
      description={description}
      actionHref="/register?role=LANDLORD"
      actionLabel="List your room"
    />
  );
}

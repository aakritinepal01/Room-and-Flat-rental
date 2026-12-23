import { Building2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function EmptyState({
  title,
  description,
  actionHref,
  actionLabel,
}: {
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <Card className="px-6 py-12 text-center sm:px-10">
      <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-brown-tan/35 text-brown-primary"><Building2 size={29} strokeWidth={1.5} /></div>
      <h3 className="mt-5 font-serif text-2xl font-semibold text-brown-dark">{title}</h3>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-brown-muted">{description}</p>
      {actionHref && actionLabel && <ButtonLink href={actionHref} className="mt-6">{actionLabel}</ButtonLink>}
    </Card>
  );
}

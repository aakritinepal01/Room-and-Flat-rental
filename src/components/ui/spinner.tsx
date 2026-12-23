export function Spinner({ label = "Loading" }: { label?: string }) {
  return (
    <span role="status" className="inline-flex items-center gap-2 text-sm text-brown-muted">
      <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-brown-tan border-t-brown-primary" />
      {label}
    </span>
  );
}

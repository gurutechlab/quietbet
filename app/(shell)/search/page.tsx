export default function SearchPage() {
  return (
    <div className="mx-auto max-w-lg space-y-4">
      <h1 className="text-xl font-semibold text-rh-text">Search</h1>
      <p className="text-sm text-rh-text-muted">
        Placeholder — wire markets index and full-text search in a later phase.
      </p>
      <input
        type="search"
        placeholder="Search markets…"
        className="w-full rounded-lg border border-rh-border bg-rh-bg-raised px-4 py-3 text-sm text-rh-text placeholder:text-rh-text-muted"
        disabled
      />
    </div>
  );
}

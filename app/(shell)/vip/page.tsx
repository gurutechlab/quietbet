export default function VipPage() {
  return (
    <div className="mx-auto max-w-lg space-y-4">
      <h1 className="text-xl font-semibold text-rh-text">VIP progress</h1>
      <p className="text-sm text-rh-text-muted">
        Track tier and rewards — placeholder progress bar.
      </p>
      <div className="rounded-xl border border-rh-border bg-rh-bg-raised p-4">
        <div className="flex justify-between text-sm text-rh-text">
          <span>Gold II</span>
          <span className="font-mono text-rh-accent">72%</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-rh-bg-surface">
          <div className="h-full w-[72%] rounded-full bg-rh-accent" />
        </div>
      </div>
    </div>
  );
}

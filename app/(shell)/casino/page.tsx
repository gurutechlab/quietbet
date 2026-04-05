import { PlinkoDemo } from "@/components/casino/PlinkoDemo";
import { CrashDemo } from "@/components/casino/CrashDemo";

export default function CasinoPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-rh-text">Casino</h1>
        <p className="mt-1 text-sm text-rh-text-muted">
          Originals with UI prototypes. Provably fair server templates ship in a later phase.
        </p>
      </div>

      <section className="grid gap-4 lg:grid-cols-2">
        <PlinkoDemo />
        <CrashDemo />
      </section>

      <section className="rounded-xl border border-dashed border-rh-border bg-rh-bg-raised/50 p-6 text-center text-sm text-rh-text-muted">
        Slots grid placeholder — add game tiles and RTP metadata when integrating providers.
      </section>
    </div>
  );
}

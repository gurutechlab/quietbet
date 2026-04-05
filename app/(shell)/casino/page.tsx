import { PlinkoDemo } from "@/components/casino/PlinkoDemo";
import { CrashDemo } from "@/components/casino/CrashDemo";

const games = [
  { title: "Hit me! Blackjack", hue: "from-violet-600/50 to-purple-900/40" },
  { title: "Clear the Deck", hue: "from-indigo-600/40 to-slate-900/50" },
  { title: "21 or Bust", hue: "from-rose-600/35 to-zinc-900/50" },
  { title: "Skill Slots", hue: "from-amber-500/40 to-orange-900/40" },
  { title: "Blocks", hue: "from-cyan-500/35 to-blue-950/50" },
  { title: "Think-o", hue: "from-fb-neon/25 to-emerald-950/40" },
] as const;

export default function CasinoPage() {
  return (
    <div className="mx-auto max-w-lg space-y-8 pb-4 lg:max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Play</h1>
        <p className="mt-1 text-sm text-rh-text-muted">Originals & house games — demo UI</p>
      </div>

      <section className="grid grid-cols-2 gap-3 sm:gap-4">
        {games.map((g) => (
          <button
            key={g.title}
            type="button"
            className="flex flex-col overflow-hidden rounded-xl border border-rh-border bg-fb-card-casino text-left ring-1 ring-white/5 transition hover:border-fb-purple/40 hover:ring-fb-purple/20"
          >
            <span className="px-3 pt-3 text-sm font-semibold text-white">{g.title}</span>
            <div className="m-3 mt-2 flex min-h-[100px] items-center justify-center rounded-lg bg-[#050a10] ring-1 ring-inset ring-white/5">
              <div className={`h-full w-full rounded-md bg-gradient-to-br ${g.hue} opacity-90`} />
            </div>
          </button>
        ))}
      </section>

      <section>
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-rh-text-muted">
          Fastbet originals
        </h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <PlinkoDemo />
          <CrashDemo />
        </div>
      </section>
    </div>
  );
}

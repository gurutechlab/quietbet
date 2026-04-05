import { mockWinFeed } from "@/lib/mocks/wins";

const tiles = [
  { title: "KENO", sub: "Live studio", user: "djfox", accent: "from-violet-600/40 to-fuchsia-600/30" },
  { title: "CULINARY CLASH", sub: "Pragmatic", user: "mira", accent: "from-amber-600/40 to-orange-600/30" },
  { title: "CRASH", sub: "Originals", user: "kai", accent: "from-emerald-600/40 to-cyan-600/30" },
  { title: "FED WATCH", sub: "Events", user: "nova", accent: "from-sky-600/40 to-blue-700/30" },
];

export function LiveWinsRow() {
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rh-bg-surface px-3 py-1 text-xs font-semibold text-white ring-1 ring-rh-border">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-fb-neon" />
          Live Wins
        </span>
      </div>
      <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
        {tiles.map((t, i) => {
          const w = mockWinFeed[i % mockWinFeed.length];
          return (
            <article
              key={t.title}
              className="w-[140px] shrink-0 overflow-hidden rounded-xl border border-rh-border bg-rh-bg-raised shadow-lg shadow-black/30"
            >
              <div className={`h-24 bg-gradient-to-br ${t.accent} relative`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_50%)]" />
              </div>
              <div className="space-y-1 p-2.5">
                <h3 className="text-xs font-bold leading-tight text-white">{t.title}</h3>
                <p className="text-[10px] text-rh-text-muted">{t.sub}</p>
                <div className="flex items-center gap-1.5 border-t border-rh-border pt-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-rh-bg-muted text-[10px]">
                    {w.user.slice(0, 1)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[10px] font-medium text-rh-text">{w.user}</p>
                    <p className="font-mono text-[10px] text-fb-neon">
                      +{w.amountUsd.toFixed(0)}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

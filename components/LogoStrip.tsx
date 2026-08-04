"use client";

const logos = [
  "Helix Capital", "NorthBank", "Aurora Pay", "Meridian DAO",
  "Polaris Trust", "Quantum FX", "Vesta Markets", "Atlas Bridge",
  "Cobalt Finance", "Nexa Exchange", "Orbital", "Tessera",
  "Vortex Labs", "Equity Ledger", "Phaeton", "Zenith Custody",
];

export default function LogoStrip() {
  return (
    <section className="relative border-y border-white/5 bg-ink-900/40 py-14 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col items-center gap-2 text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
            // Trusted by 1,800+ institutions
          </span>
          <h3 className="text-sm text-white/60">
            From global banks to crypto-native treasuries
          </h3>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-ink-950 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-ink-950 to-transparent" />

          <div className="flex w-max marquee-track">
            {[...logos, ...logos].map((logo, i) => (
              <div
                key={i}
                className="flex h-12 w-44 shrink-0 items-center justify-center px-6"
              >
                <span className="whitespace-nowrap text-base font-medium tracking-tight text-white/30 transition hover:text-white/60">
                  {logo}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

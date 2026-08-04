"use client";

import { motion } from "framer-motion";

const stories = [
  {
    company: "Helix Capital",
    quote:
      "DeFiBlocks reduced our settlement time from hours to seconds. The MPC architecture gave our risk committee the confidence to deploy nine figures onchain.",
    person: "Lena Marquez",
    role: "Head of Digital Assets",
    metric: "$4.2B",
    metricLabel: "settled in Q1",
    accent: "#7DF9D2",
  },
  {
    company: "Aurora Pay",
    quote:
      "We launched our cross-border stablecoin product in six weeks. The compliance engine alone would have taken us a year to build internally.",
    person: "Davit Khachidze",
    role: "CTO",
    metric: "6 weeks",
    metricLabel: "to production",
    accent: "#5BC0EB",
  },
  {
    company: "Meridian DAO",
    quote:
      "The policy engine scales with us. We went from 3 signers to a 14-person quorum without changing a single line of integration code.",
    person: "Priya Anand",
    role: "Treasury Lead",
    metric: "14-of-21",
    metricLabel: "quorum policies",
    accent: "#7DF9D2",
  },
];

export default function Stories() {
  return (
    <section className="relative border-y border-white/5 bg-ink-900/40 py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            // Customer outcomes
          </span>
          <h2 className="mt-4 text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-white md:text-5xl">
            Receipts, not promises.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {stories.map((s, i) => (
            <motion.article
              key={s.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative flex flex-col rounded-2xl border border-white/[0.06] bg-ink-950 p-8 transition hover:border-white/[0.12]"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-white/50">
                  {s.company}
                </span>
                <div
                  className="h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: s.accent,
                    boxShadow: `0 0 12px ${s.accent}80`,
                  }}
                />
              </div>

              <div className="mb-8 border-b border-white/[0.06] pb-8">
                <div
                  className="text-5xl font-medium tracking-tight"
                  style={{ color: s.accent }}
                >
                  {s.metric}
                </div>
                <div className="mt-1 text-sm text-white/50">{s.metricLabel}</div>
              </div>

              <p className="mb-8 flex-1 text-[15px] leading-relaxed text-white/75">
                "{s.quote}"
              </p>

              <div className="flex items-center gap-3 border-t border-white/[0.06] pt-5">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold"
                  style={{
                    backgroundColor: `${s.accent}20`,
                    color: s.accent,
                  }}
                >
                  {s.person.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{s.person}</div>
                  <div className="text-xs text-white/50">{s.role}</div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

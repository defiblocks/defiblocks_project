"use client";

import { motion } from "framer-motion";
import { Building2, TrendingUp, CreditCard, Landmark, Sparkles, Rocket } from "lucide-react";

const industries = [
  {
    icon: TrendingUp,
    name: "Trading firms",
    desc: "Capital-efficient infrastructure for high-frequency desks and OTC operations.",
  },
  {
    icon: Building2,
    name: "Fintech & exchanges",
    desc: "Power retail products with reliable, secure crypto rails.",
  },
  {
    icon: CreditCard,
    name: "Payments",
    desc: "Orchestrate cross-border stablecoin payments across any rail.",
  },
  {
    icon: Landmark,
    name: "Banks",
    desc: "Launch and monetize regulated digital asset services for clients.",
  },
  {
    icon: Sparkles,
    name: "Web3",
    desc: "Bring your business onchain with seamless, secure customer flows.",
  },
  {
    icon: Rocket,
    name: "Startups",
    desc: "Everything you need to launch and scale onchain products fast.",
  },
];

export default function Industries() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex items-end justify-between gap-8 flex-wrap">
          <div className="max-w-xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              // Who we serve
            </span>
            <h2 className="mt-4 text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-white md:text-5xl">
              Powering the<br />
              entire spectrum.
            </h2>
          </div>
          <a
            href="#"
            className="font-mono text-sm text-white/60 transition hover:text-accent"
          >
            View all industries →
          </a>
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.04] sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((item, i) => (
            <motion.a
              key={item.name}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative overflow-hidden bg-ink-900 p-8 transition hover:bg-ink-800"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/0 opacity-0 transition group-hover:opacity-100 group-hover:from-accent/[0.02] group-hover:to-sky-glow/[0.05]" />

              <div className="relative">
                <item.icon
                  className="mb-6 h-7 w-7 text-white/50 transition group-hover:text-accent"
                  strokeWidth={1.25}
                />
                <h4 className="mb-2 text-xl font-medium tracking-tight text-white">
                  {item.name}
                </h4>
                <p className="text-sm leading-relaxed text-white/55">
                  {item.desc}
                </p>
                <div className="mt-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-white/30 transition group-hover:text-accent">
                  Explore use case
                  <span>→</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

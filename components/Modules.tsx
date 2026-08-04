"use client";

import { motion } from "framer-motion";
import {
  Wallet, ArrowLeftRight, Lock, Coins, Network, Boxes, Code2, Layers,
} from "lucide-react";

const modules = [
  {
    icon: Wallet,
    name: "Wallet-as-a-Service",
    desc: "White-label, MPC-secured wallets that scale to millions of end-users.",
  },
  {
    icon: ArrowLeftRight,
    name: "Settlement",
    desc: "Real-time stablecoin settlement across 25+ payment corridors.",
  },
  {
    icon: Lock,
    name: "Custody",
    desc: "Institutional cold and warm storage with policy-driven approvals.",
  },
  {
    icon: Coins,
    name: "Tokenization",
    desc: "Issue and manage tokenized securities, funds, and real-world assets.",
  },
  {
    icon: Network,
    name: "DeFiBlocks Network",
    desc: "Direct connectivity to exchanges, OTC desks, and counterparties.",
  },
  {
    icon: Boxes,
    name: "Treasury",
    desc: "Unified treasury operations across chains, assets, and entities.",
  },
  {
    icon: Code2,
    name: "Developer Suite",
    desc: "REST + WebSocket APIs, SDKs in 8 languages, sandbox environments.",
  },
  {
    icon: Layers,
    name: "Compliance Engine",
    desc: "Travel Rule, sanctions, and on-chain analytics in one workflow.",
  },
];

export default function Modules() {
  return (
    <section className="relative border-y border-white/5 bg-ink-900/40 py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            // Platform modules
          </span>
          <h2 className="mt-4 text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-white md:text-5xl">
            Compose what you need.
          </h2>
          <p className="mt-6 text-base text-white/60">
            Eight modular products. One unified architecture. Activate only what
            you need today, scale into the rest tomorrow.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.04] sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative bg-ink-900 p-7 transition hover:bg-ink-800"
            >
              <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition group-hover:border-accent/40 group-hover:bg-accent/5">
                <m.icon className="h-4.5 w-4.5 text-white/70 transition group-hover:text-accent" strokeWidth={1.5} />
              </div>
              <h4 className="mb-2 text-base font-medium tracking-tight text-white">
                {m.name}
              </h4>
              <p className="text-sm leading-relaxed text-white/55">
                {m.desc}
              </p>
              <div className="mt-5 font-mono text-[11px] text-white/30 transition group-hover:text-accent">
                Learn more →
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950" />
 
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute -right-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-sky-glow/10 blur-[120px]" />
      </div>

      <div className="absolute inset-0 grid-bg opacity-40" />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            // The next move
          </span>
          <h2 className="mx-auto mt-6 max-w-3xl text-5xl font-medium leading-[1.05] tracking-[-0.02em] text-white md:text-6xl lg:text-7xl">
            Ready to build the<br />
            <span className="gradient-text italic font-light">next financial system?</span>
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-base text-white/60">
            Talk to our team about your roadmap. We'll show you what's possible
            in a live walkthrough — and design an architecture for your scale.
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <button className="group relative inline-flex items-center gap-2 overflow-hidden rounded-md bg-white px-6 py-3.5 text-sm font-medium text-ink-950 transition hover:bg-accent">
              Talk to sales
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </button>
            <button className="rounded-md border border-white/10 bg-white/[0.02] px-6 py-3.5 text-sm text-white backdrop-blur-md transition hover:border-accent/40 hover:bg-white/[0.05]">
              Start building →
            </button>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-wider text-white/40">
            <span>SOC 2 Type II</span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span>$1B Insurance</span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span>99.999% Uptime</span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span>1,800+ Customers</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

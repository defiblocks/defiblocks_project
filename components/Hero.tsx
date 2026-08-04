"use client";

import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, Globe } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0 glow-radial" />

      <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-32 lg:pt-32 lg:pb-40">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 backdrop-blur-md"
        >
          <span className="flex h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(125,249,210,0.8)]" />
          <span className="font-mono text-xs uppercase tracking-wider text-white/70">
            v4.2 — Multi-chain settlement live
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="max-w-5xl text-[clamp(2.75rem,7vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-white"
        >
          The infrastructure layer for{" "}
          <span className="gradient-text italic font-light">onchain finance.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-8 max-w-xl text-lg leading-relaxed text-white/60"
        >
          Custody, settlement, and orchestration for institutions deploying capital
          onchain. One platform. Every chain. Zero compromises.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <button className="group relative inline-flex items-center gap-2 overflow-hidden rounded-md bg-white px-5 py-3 text-sm font-medium text-ink-950 transition hover:bg-accent">
            <span className="relative z-10">Talk to sales</span>
            <ArrowRight className="relative z-10 h-4 w-4 transition group-hover:translate-x-0.5" />
          </button>
          <button className="group inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.02] px-5 py-3 text-sm text-white/80 backdrop-blur-md transition hover:border-accent/40 hover:bg-white/[0.05] hover:text-white">
            Read the docs
            <span className="font-mono text-xs text-white/40 transition group-hover:text-accent">
              [↗]
            </span>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/5 lg:grid-cols-4"
        >
          {[
            { icon: Shield, label: "MPC-secured", value: "$8T+", note: "in custody" },
            { icon: Zap, label: "Avg latency", value: "<400ms", note: "settlement" },
            { icon: Globe, label: "Networks", value: "120+", note: "supported" },
            { icon: null, label: "Uptime", value: "99.999%", note: "SLA" },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-ink-950 px-6 py-7 transition hover:bg-ink-900"
            >
              <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-white/40">
                {stat.icon && <stat.icon className="h-3 w-3" />}
                {stat.label}
              </div>
              <div className="flex items-baseline gap-2">
                <div className="text-3xl font-medium tracking-tight text-white">
                  {stat.value}
                </div>
                <div className="text-xs text-white/40">{stat.note}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
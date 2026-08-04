"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Pillars() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-20 flex items-end justify-between gap-8 flex-wrap">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              // Two tracks. One platform.
            </span>
            <h2 className="mt-4 text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-white md:text-5xl">
              Your stack.<br />Your strategy.
            </h2>
          </div>
          <p className="max-w-md text-base text-white/60">
            Whether you're tokenizing real-world assets or settling stablecoin
            payments — DeFiBlocks gives you the rails, the security, and the
            governance to operate at institutional scale.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <PillarCard
            tag="Track 01"
            title="Digital asset infrastructure"
            description="Build, custody, and automate digital asset products. From treasury operations to wallet-as-a-service, deploy production-grade infrastructure in days — not months."
            features={[
              "MPC-CMP custody architecture",
              "Smart-contract policy engine",
              "120+ chains, 1,400+ assets",
              "SOC 2 Type II + ISO 27001",
            ]}
            accent="from-accent/40 to-accent/0"
            chartColor="#7DF9D2"
          />
          <PillarCard
            tag="Track 02"
            title="Stablecoin infrastructure"
            description="Move money globally with compliance built in. Issue, settle, and reconcile stablecoin flows across networks with embedded screening, governance, and audit trails."
            features={[
              "Multi-issuer support (USDC, EURC, PYUSD)",
              "Travel Rule + sanctions screening",
              "Sub-second routing across rails",
              "Programmable batch settlement",
            ]}
            accent="from-sky-glow/40 to-sky-glow/0"
            chartColor="#5BC0EB"
          />
        </div>
      </div>
    </section>
  );
}

function PillarCard({
  tag,
  title,
  description,
  features,
  accent,
  chartColor,
}: {
  tag: string;
  title: string;
  description: string;
  features: string[];
  accent: string;
  chartColor: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="group relative overflow-hidden rounded-3xl border border-white/[0.06] bg-ink-900 p-8 lg:p-10 transition hover:border-white/[0.12]"
    >
      <div
        className={`pointer-events-none absolute -top-32 -right-32 h-64 w-64 rounded-full bg-gradient-radial ${accent} blur-3xl opacity-50 transition group-hover:opacity-80`}
        style={{
          background: `radial-gradient(circle, ${chartColor}40 0%, transparent 70%)`,
        }}
      />

      <div className="relative">
        <div className="mb-6 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
            {tag}
          </span>
          <ArrowUpRight className="h-5 w-5 text-white/30 transition group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>

        <h3 className="mb-4 text-2xl font-medium leading-tight tracking-tight text-white md:text-3xl">
          {title}
        </h3>

        <p className="mb-8 max-w-md text-[15px] leading-relaxed text-white/60">
          {description}
        </p>

        <div className="mb-8 h-24 rounded-xl border border-white/5 bg-ink-950/60 p-3">
          <MiniChart color={chartColor} />
        </div>

        <ul className="space-y-2.5">
          {features.map((f, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-white/70">
              <span
                className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                style={{ backgroundColor: chartColor }}
              />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function MiniChart({ color }: { color: string }) {
  // Generate a deterministic looking chart line
  const points = [
    [0, 60], [10, 55], [20, 58], [30, 45], [40, 50],
    [50, 35], [60, 40], [70, 28], [80, 32], [90, 18], [100, 22],
  ];
  const path = points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`)
    .join(" ");
  const area = `${path} L 100 80 L 0 80 Z`;

  return (
    <svg viewBox="0 0 100 80" className="h-full w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`fill-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[20, 40, 60].map((y) => (
        <line
          key={y}
          x1="0"
          x2="100"
          y1={y}
          y2={y}
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="0.3"
        />
      ))}
      <path d={area} fill={`url(#fill-${color})`} />
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.filter((_, i) => i % 2 === 0).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.2" fill={color} />
      ))}
    </svg>
  );
}

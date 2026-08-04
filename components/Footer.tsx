"use client";

import Image from "next/image";

const sections = [
  {
    title: "Products",
    links: [
      "Treasury", "Wallet-as-a-Service", "Embedded Wallets", "Tokenization",
      "Settlement", "Staking", "DeFi", "Network",
    ],
  },
  {
    title: "Platform",
    links: [
      "Security", "Policy & governance", "Compliance",
      "Flexible deployment", "Partners", "Support",
    ],
  },
  {
    title: "Industries",
    links: [
      "Trading firms", "Fintechs", "Payments", "Banks", "Web3", "Startups",
    ],
  },
  {
    title: "Company",
    links: [
      "About", "Careers", "Customers", "Blog", "Press", "Contact",
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-ink-950 pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image
              src="/defiblocks-lockup-white.png"
              alt="DeFiBlocks"
              width={640}
              height={120}
              className="h-8 w-auto"
            />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/55">
              Onchain infrastructure for institutions building the next generation
              of financial products.
            </p>

            <div className="mt-8 max-w-sm">
              <label className="font-mono text-[11px] uppercase tracking-wider text-white/40">
                // Subscribe to the brief
              </label>
              <div className="mt-3 flex gap-2">
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="flex-1 rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white placeholder:text-white/30 focus:border-accent/40 focus:outline-none"
                />
                <button className="rounded-md bg-white px-4 py-2 text-sm font-medium text-ink-950 transition hover:bg-accent hover:text-white">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {sections.map((s) => (
              <div key={s.title}>
                <h5 className="mb-4 font-mono text-[11px] uppercase tracking-wider text-white/40">
                  {s.title}
                </h5>
                <ul className="space-y-2.5">
                  {s.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-sm text-white/60 transition hover:text-white"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-8">
          <div className="flex flex-wrap items-center gap-6 text-xs text-white/40">
            <span>© 2026 DeFiBlocks Inc.</span>
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Cookies</a>
            <a href="#" className="hover:text-white">Regulated entities</a>
          </div>
          <div className="flex items-center gap-4 text-xs text-white/40">
            <a href="#" aria-label="X / Twitter" className="hover:text-white">X</a>
            <a href="#" aria-label="LinkedIn" className="hover:text-white">LinkedIn</a>
            <a href="#" aria-label="GitHub" className="hover:text-white">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
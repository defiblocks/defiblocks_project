"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Platform", hasDropdown: true },
  { label: "Solutions", hasDropdown: true },
  { label: "Resources", hasDropdown: true },
  { label: "Pricing", hasDropdown: false },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="relative z-50 hidden border-b border-white/5 bg-ink-950 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-6 py-2.5 text-xs">
          <span className="flex h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
          <span className="font-mono text-white/60">
            DeFiBlocks is launching soon — sign up for early access.
          </span>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${scrolled
          ? "border-b border-white/5 bg-ink-950/80 backdrop-blur-xl"
          : "bg-transparent"
          }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-10">
            <Link href="/" className="flex items-center group">
              <Image
                src="/defiblocks-lockup-white.png"
                alt="DeFiBlocks"
                width={640}
                height={120}
                priority
                className="h-7 w-auto"
              />
            </Link>

            <nav className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  className="flex items-center gap-1 rounded-md px-3 py-2 text-sm text-white/70 transition hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                  {link.hasDropdown && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/kyc"
              className="hidden rounded-md px-4 py-2 text-sm text-white/70 transition hover:text-white md:block"
            >
              Start KYC
            </Link>
            <button className="hidden rounded-md px-4 py-2 text-sm text-white/70 transition hover:text-white md:block">
              Sign in
            </button>
            <button className="group relative hidden overflow-hidden rounded-md bg-white px-4 py-2 text-sm font-medium text-ink-950 transition hover:bg-accent hover:text-white md:block">
              Talk to sales
            </button>
            <button
              className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-white lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-white/5 bg-ink-950 lg:hidden">
            <nav className="flex flex-col px-6 py-4">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  className="flex items-center justify-between border-b border-white/5 py-3 text-sm text-white/80 last:border-0"
                >
                  {link.label}
                  {link.hasDropdown && <ChevronDown className="h-4 w-4 opacity-60" />}
                </button>
              ))}
              <Link
                href="/kyc"
                className="border-b border-white/5 py-3 text-sm text-white/80"
              >
                Start KYC
              </Link>
              <div className="mt-4 flex flex-col gap-2">
                <button className="rounded-md border border-white/10 py-2.5 text-sm text-white">
                  Sign in
                </button>
                <button className="rounded-md bg-white py-2.5 text-sm font-medium text-ink-950">
                  Talk to sales
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
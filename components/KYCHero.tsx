"use client";

import { motion } from "framer-motion";

export default function KYCHero() {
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
                        Institutional verification
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.05 }}
                    className="max-w-3xl text-[clamp(2.5rem,6vw,4rem)] font-medium leading-[1.02] tracking-[-0.03em] text-white"
                >
                    Verify your identity in<br />
                    <span className="gradient-text italic font-light">seconds.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="mt-8 max-w-2xl text-lg leading-relaxed text-white/60"
                >
                    Complete KYC verification with your personal or company details.
                    We verify your identity securely and grant you access immediately upon approval.
                </motion.p>
            </div>
        </section>
    );
}
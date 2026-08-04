"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Loader2, AlertCircle } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function VerifyingPage() {
    const [status, setStatus] = useState<"verifying" | "success" | "error">(
        "verifying"
    );

    useEffect(() => {
        // Simulate verification process
        const timer = setTimeout(() => {
            // Randomly show success for demo
            setStatus("success");
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <main className="relative min-h-screen bg-ink-950">
            <Navbar />

            <section className="relative overflow-hidden min-h-[60vh] flex items-center justify-center">
                <div className="absolute inset-0 grid-bg" />
                <div className="absolute inset-0 glow-radial" />

                <div className="relative mx-auto max-w-2xl px-6 py-32">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="rounded-2xl border border-white/[0.06] bg-ink-950 p-12 text-center"
                    >
                        {status === "verifying" && (
                            <>
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                    className="flex justify-center mb-6"
                                >
                                    <Loader2 className="h-12 w-12 text-accent" />
                                </motion.div>
                                <h1 className="text-3xl font-medium text-white mb-3">
                                    Verifying your information
                                </h1>
                                <p className="text-white/60 mb-2">
                                    Please wait while we securely verify your details...
                                </p>
                                <p className="text-xs text-white/40">
                                    This typically takes a few seconds
                                </p>
                            </>
                        )}

                        {status === "success" && (
                            <>
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 0.5 }}
                                    className="flex justify-center mb-6"
                                >
                                    <CheckCircle className="h-16 w-16 text-accent" />
                                </motion.div>
                                <h1 className="text-3xl font-medium text-white mb-3">
                                    Verification successful!
                                </h1>
                                <p className="text-white/60 mb-8">
                                    Your identity has been verified. You now have full access to DeFiBlocks.
                                </p>
                                <Link
                                    href="/"
                                    className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-medium text-ink-950 transition hover:bg-accent"
                                >
                                    Return to home
                                </Link>
                            </>
                        )}

                        {status === "error" && (
                            <>
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 0.5 }}
                                    className="flex justify-center mb-6"
                                >
                                    <AlertCircle className="h-16 w-16 text-red-500" />
                                </motion.div>
                                <h1 className="text-3xl font-medium text-white mb-3">
                                    Verification failed
                                </h1>
                                <p className="text-white/60 mb-8">
                                    We couldn't verify your information. Please try again or contact support.
                                </p>
                                <Link
                                    href="/kyc"
                                    className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-medium text-ink-950 transition hover:bg-accent"
                                >
                                    Try again
                                </Link>
                            </>
                        )}
                    </motion.div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
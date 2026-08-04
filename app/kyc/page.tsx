import Navbar from "@/components/Navbar";
import KYCHero from "@/components/KYCHero";
import KYCForm from "@/components/KYCForm";
import Footer from "@/components/Footer";

export const metadata = {
    title: "KYC Verification | DeFiBlocks",
    description: "Complete your KYC verification to access DeFiBlocks.",
};

export default function KYCPage() {
    return (
        <main className="relative min-h-screen bg-ink-950">
            <Navbar />
            <KYCHero />
            <KYCForm />
            <Footer />
        </main>
    );
}
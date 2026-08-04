import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DeFiBlocks",
  description:
    "DeFiBlocks is the operating system for digital asset operations. ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="grain">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import OceanCanvas from "@/components/OceanCanvas";
import LoadingScreen from "@/components/LoadingScreen";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Marine Brains — Ocean Intelligence",
  description:
    "Dive into the minds of dolphins, octopuses, whales, sharks, and other marine marvels. Explore the neuroscience of the ocean's most intelligent creatures.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased ${cormorant.variable}`}>
        {/* Loading screen */}
        <LoadingScreen />

        {/* Fixed deep-sea background */}
        <div className="ocean-bg" />

        {/* Bioluminescent particle system */}
        <OceanCanvas />

        {/* Navigation */}
        <Navbar />

        {/* Page content */}
        {children}

        {/* Footer */}
        <footer
          style={{
            borderTop: "1px solid rgba(255,255,255,0.05)",
            padding: "48px 24px",
            position: "relative",
            zIndex: 10,
          }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
              textAlign: "center",
            }}
          >
            {/* Wordmark */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="9" stroke="#a78bfa" strokeWidth="1.2" />
                <path d="M4 10 Q7 6 10 10 Q13 14 16 10" stroke="#a78bfa" strokeWidth="1.4" strokeLinecap="round" fill="none" />
              </svg>
              <span style={{ fontSize: "0.875rem", fontWeight: 700, letterSpacing: "-0.02em", color: "#f0f6ff" }}>
                Marine<span style={{ color: "#a78bfa" }}>Brains</span>
              </span>
            </div>

            {/* Nav */}
            <div style={{ display: "flex", gap: 28 }}>
              {[
                { href: "/", label: "Home" },
                { href: "/animals", label: "Animals" },
                { href: "/animals/dolphin", label: "Dolphin" },
                { href: "/animals/octopus", label: "Octopus" },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  style={{
                    fontSize: "0.75rem",
                    color: "rgba(255,255,255,0.25)",
                    textDecoration: "none",
                    letterSpacing: "0.05em",
                    transition: "color 0.2s",
                  }}
                >
                  {label}
                </Link>
              ))}
            </div>

            <p style={{ fontSize: "0.6875rem", color: "rgba(255,255,255,0.12)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
              Exploring the neuroscience of the deep ocean
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}

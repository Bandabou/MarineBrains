import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import { animals } from "@/lib/animals";
import AnimateIn from "@/components/AnimateIn";
import JellyfishLottie from "@/components/JellyfishLottie";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "600"],
  variable: "--font-display",
  display: "swap",
});

const STATS = [
  { value: "500M", label: "Neurons in an octopus" },
  { value: "9 kg", label: "Sperm whale brain weight" },
  { value: "450M", label: "Years sharks have existed" },
];

export default function Home() {
  const featured = animals.slice(0, 3);

  return (
    <main
      className={cormorant.variable}
      style={{ position: "relative", minHeight: "100vh" }}
    >

      {/* ────────────────────────────────────────
          HERO — split layout
      ──────────────────────────────────────── */}
      <section
        style={{
          position: "relative",
          minHeight: "100svh",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          paddingTop: 64,
        }}
      >
        {/* Subtle glow */}
        <div style={{ position: "absolute", inset: 0, zIndex: 0,
          background: "radial-gradient(ellipse 60% 60% at 70% 50%, rgba(124,58,237,0.12) 0%, transparent 70%)" }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 10,
            width: "100%",
            maxWidth: 1200,
            margin: "0 auto",
            padding: "80px 40px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 40,
            alignItems: "center",
          }}
          className="hero-grid"
        >
          {/* ── LEFT: text ── */}
          <div>
            {/* Badge */}
            <div className="fade-up-1" style={{ marginBottom: 32 }}>
              <span style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "6px 16px", borderRadius: 100,
                border: "1px solid rgba(167,139,250,0.25)",
                background: "rgba(167,139,250,0.07)",
                fontSize: "0.6875rem", fontWeight: 600,
                letterSpacing: "0.2em", textTransform: "uppercase", color: "#a78bfa",
              }}>
                <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#a78bfa",
                  display: "inline-block", boxShadow: "0 0 8px #a78bfa",
                  animation: "pulse-glow 2s ease-in-out infinite" }} />
                Ocean Intelligence
              </span>
            </div>

            {/* Headline */}
            <h1 className="fade-up-2" style={{ marginBottom: 24 }}>
              <span style={{
                display: "block",
                fontSize: "clamp(3.5rem, 8vw, 7.5rem)",
                fontWeight: 300, lineHeight: 0.88,
                letterSpacing: "0.03em", textTransform: "uppercase",
                fontFamily: "var(--font-display)", color: "#f0f4ff",
              }}>
                Marine
              </span>
              <span className="glow-cyan" style={{
                display: "block",
                fontSize: "clamp(3.5rem, 8vw, 7.5rem)",
                fontWeight: 300, lineHeight: 0.88,
                letterSpacing: "0.03em", textTransform: "uppercase",
                fontFamily: "var(--font-display)",
              }}>
                Brains
              </span>
            </h1>

            {/* Tagline */}
            <p className="fade-up-3" style={{
              fontSize: "clamp(0.9375rem, 1.5vw, 1.0625rem)",
              color: "rgba(168,190,230,0.65)",
              maxWidth: 420, lineHeight: 1.75, fontWeight: 400,
              marginBottom: 40,
            }}>
              Dive into the minds of the ocean&apos;s most extraordinary
              creatures. Discover how they think, feel, and experience the deep.
            </p>

            {/* CTAs */}
            <div className="fade-up-4" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/animals" className="btn-primary">
                Explore the Minds
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <a href="#featured" className="btn-ghost">What&apos;s inside</a>
            </div>
          </div>

          {/* ── RIGHT: jellyfish ── */}
          <div className="fade-up-1" style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            position: "relative",
          }}>
            {/* Glow behind jellyfish */}
            <div style={{
              position: "absolute", width: "60%", height: "60%",
              background: "radial-gradient(circle, rgba(167,139,250,0.18) 0%, transparent 70%)",
              borderRadius: "50%", filter: "blur(40px)",
            }} />
            <div style={{ width: "min(460px, 90%)", aspectRatio: "1", position: "relative", zIndex: 1 }}>
              <JellyfishLottie />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: "absolute", bottom: 32, left: "50%",
          transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center",
          gap: 8, opacity: 0.3, animation: "float 3s ease-in-out infinite",
        }}>
          <span style={{ fontSize: "0.625rem", fontWeight: 600,
            letterSpacing: "0.25em", textTransform: "uppercase", color: "#a78bfa" }}>
            Scroll
          </span>
          <div style={{ width: 1, height: 40,
            background: "linear-gradient(180deg, #a78bfa, transparent)" }} />
        </div>
      </section>


      {/* ────────────────────────────────────────
          FEATURED MINDS
      ──────────────────────────────────────── */}
      <section
        id="featured"
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "100px 24px",
          position: "relative",
          zIndex: 10,
        }}
      >
        <AnimateIn style={{ marginBottom: 56 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <span className="section-label">Featured Minds</span>
            <h2
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                color: "#f0f6ff",
                maxWidth: 500,
              }}
            >
              Meet the minds beneath the surface
            </h2>
          </div>
        </AnimateIn>

        {/* 3-column photo cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 16,
          }}
        >
          {featured.map((animal, i) => (
            <AnimateIn key={animal.slug} delay={i * 120}>
              <Link href={`/animals/${animal.slug}`} style={{ textDecoration: "none", display: "block" }}>
                <div
                  className="photo-card"
                  style={{ aspectRatio: "3/4" }}
                >
                  <Image
                    src={animal.image}
                    alt={animal.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                  <div className="card-overlay" />

                  {/* Accent bar */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 2,
                      background: `linear-gradient(90deg, ${animal.accentColor}, transparent)`,
                      zIndex: 2,
                    }}
                  />

                  {/* Content */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: "28px 24px",
                      zIndex: 2,
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.6875rem",
                        fontWeight: 600,
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: animal.accentColor,
                        marginBottom: 6,
                      }}
                    >
                      {animal.tagline}
                    </p>
                    <h3
                      style={{
                        fontSize: "1.75rem",
                        fontWeight: 700,
                        letterSpacing: "-0.025em",
                        color: "#f0f6ff",
                        marginBottom: 14,
                      }}
                    >
                      {animal.name}
                    </h3>
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        fontSize: "0.8125rem",
                        fontWeight: 600,
                        color: animal.accentColor,
                      }}
                    >
                      Explore
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </AnimateIn>
          ))}
        </div>

        {/* View all link */}
        <AnimateIn delay={400} style={{ marginTop: 48, textAlign: "center" }}>
          <Link
            href="/animals"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              fontSize: "0.875rem",
              fontWeight: 600,
              color: "#a78bfa",
              textDecoration: "none",
              border: "1px solid rgba(167,139,250,0.35)",
              background: "rgba(167,139,250,0.07)",
              padding: "13px 32px",
              borderRadius: 100,
              letterSpacing: "0.01em",
              transition: "all 0.3s ease",
            }}
          >
            View all 6 species
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </AnimateIn>
      </section>

      {/* ────────────────────────────────────────
          STATS
      ──────────────────────────────────────── */}
      <section
        style={{
          padding: "80px 24px",
          borderTop: "1px solid rgba(255,255,255,0.04)",
          borderBottom: "1px solid rgba(255,255,255,0.04)",
          position: "relative",
          zIndex: 10,
          background:
            "linear-gradient(180deg, transparent, rgba(14,50,80,0.12), transparent)",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 1,
            background: "rgba(255,255,255,0.05)",
            borderRadius: 20,
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          {STATS.map(({ value, label }, i) => (
            <AnimateIn
              key={label}
              delay={i * 100}
              direction="scale"
            >
              <div
                style={{
                  padding: "48px 40px",
                  background: "rgba(4,12,28,0.92)",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontSize: "clamp(2.5rem, 5vw, 3.75rem)",
                    fontWeight: 700,
                    letterSpacing: "-0.04em",
                    color: "#a78bfa",
                    lineHeight: 1,
                    marginBottom: 12,
                    textShadow: "0 0 40px rgba(34,211,238,0.4)",
                  }}
                >
                  {value}
                </div>
                <div
                  style={{
                    fontSize: "0.8125rem",
                    color: "rgba(255,255,255,0.35)",
                    letterSpacing: "0.04em",
                    fontWeight: 400,
                  }}
                >
                  {label}
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </section>

      {/* ────────────────────────────────────────
          MANIFESTO / CTA
      ──────────────────────────────────────── */}
      <section
        style={{
          padding: "120px 24px",
          textAlign: "center",
          position: "relative",
          zIndex: 10,
          maxWidth: 800,
          margin: "0 auto",
        }}
      >
        <AnimateIn>
          <span className="section-label" style={{ justifyContent: "center", marginBottom: 24 }}>
            Why it matters
          </span>
        </AnimateIn>
        <AnimateIn delay={100}>
          <h2
            style={{
              fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
              fontWeight: 700,
              letterSpacing: "-0.035em",
              lineHeight: 1.1,
              color: "#f0f6ff",
              marginBottom: 24,
            }}
          >
            Intelligence evolved{" "}
            <em style={{ fontStyle: "normal", color: "#a78bfa" }}>twice</em>
          </h2>
        </AnimateIn>
        <AnimateIn delay={200}>
          <p
            style={{
              fontSize: "1.0625rem",
              color: "rgba(168,200,230,0.6)",
              lineHeight: 1.75,
              maxWidth: 560,
              margin: "0 auto 44px",
            }}
          >
            Marine animals evolved remarkable cognitive abilities completely
            independently from land mammals — giving us a second window into
            how intelligence itself works. Studying their minds reshapes our
            understanding of consciousness, emotion, and what it means to think.
          </p>
        </AnimateIn>
        <AnimateIn delay={300}>
          <Link href="/animals" className="btn-primary">
            Explore all species
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </AnimateIn>
      </section>
    </main>
  );
}
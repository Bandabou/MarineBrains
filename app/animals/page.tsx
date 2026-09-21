import Image from "next/image";
import Link from "next/link";
import { animals } from "@/lib/animals";
import AnimateIn from "@/components/AnimateIn";

// Alternating layout pattern: wide / narrow / narrow / wide / half / half
const LAYOUT = ["eg-wide", "eg-narrow", "eg-narrow", "eg-wide", "eg-half", "eg-half"];
const HEIGHTS = [480, 480, 480, 480, 420, 420];

export default function AnimalsPage() {
  return (
    <main style={{ position: "relative", minHeight: "100vh", paddingTop: 64 }}>

      {/* ── Header ── */}
      <section
        style={{
          padding: "72px 24px 64px",
          position: "relative",
          zIndex: 10,
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        <AnimateIn>
          <div className="breadcrumb" style={{ marginBottom: 28 }}>
            <Link href="/">Home</Link>
            <span className="sep">—</span>
            <span className="active">Animals</span>
          </div>
        </AnimateIn>

        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          <AnimateIn>
            <span className="section-label" style={{ marginBottom: 16 }}>
              {animals.length} species
            </span>
          </AnimateIn>
          <AnimateIn delay={80}>
            <h1
              style={{
                fontSize: "clamp(3rem, 9vw, 7.5rem)",
                fontWeight: 300,
                lineHeight: 0.88,
                letterSpacing: "0.03em",
                textTransform: "uppercase",
                fontFamily: "var(--font-display)",
                color: "#f0f6ff",
              }}
            >
              Ocean
            </h1>
          </AnimateIn>
          <AnimateIn delay={160}>
            <h1
              className="glow-cyan"
              style={{
                fontSize: "clamp(3rem, 9vw, 7.5rem)",
                fontWeight: 300,
                lineHeight: 0.88,
                letterSpacing: "0.03em",
                textTransform: "uppercase",
                fontFamily: "var(--font-display)",
              }}
            >
              Intelligence
            </h1>
          </AnimateIn>
          <AnimateIn delay={260} style={{ marginTop: 28 }}>
            <p
              style={{
                fontSize: "1rem",
                color: "rgba(168,200,230,0.55)",
                maxWidth: 400,
                lineHeight: 1.65,
              }}
            >
              Six species. Six completely different approaches to being smart.
              Select any creature to explore the neuroscience behind its mind.
            </p>
          </AnimateIn>
        </div>
      </section>

      <hr className="hr-fade" />

      {/* ── Editorial Grid ── */}
      <section
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "48px 24px 120px",
          position: "relative",
          zIndex: 10,
        }}
      >
        <div className="editorial-grid">
          {animals.map((animal, i) => {
            const height = HEIGHTS[i] ?? 420;
            const layoutClass = LAYOUT[i] ?? "eg-half";

            return (
              <AnimateIn
                key={animal.slug}
                delay={i * 80}
                className={layoutClass}
              >
                <Link href={`/animals/${animal.slug}`} style={{ textDecoration: "none", display: "block", height }}>
                  <div
                    className="photo-card"
                    style={{
                      height: "100%",
                    }}
                  >
                    <Image
                      src={animal.image}
                      alt={animal.name}
                      fill
                      sizes="(max-width: 960px) 100vw, 66vw"
                      style={{ objectFit: "cover" }}
                    />
                    <div className="card-overlay" />

                    {/* Accent top line */}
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

                    {/* Top-right stat badge */}
                    <div
                      style={{
                        position: "absolute",
                        top: 16,
                        right: 16,
                        zIndex: 3,
                        padding: "4px 12px",
                        borderRadius: 100,
                        border: `1px solid ${animal.accentColor}40`,
                        background: "rgba(4,8,20,0.72)",
                        fontSize: "0.6875rem",
                        fontWeight: 600,
                        color: animal.accentColor,
                        letterSpacing: "0.08em",
                      }}
                    >
                      {animal.stats[0].value}
                    </div>

                    {/* Bottom content */}
                    <div
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        padding: "24px 22px",
                        zIndex: 2,
                      }}
                    >
                      <p
                        style={{
                          fontSize: "0.625rem",
                          fontWeight: 600,
                          letterSpacing: "0.22em",
                          textTransform: "uppercase",
                          color: animal.accentColor,
                          marginBottom: 5,
                        }}
                      >
                        {animal.stats[0].label}
                      </p>
                      <h2
                        style={{
                          fontSize: layoutClass === "eg-wide" ? "2rem" : "1.5rem",
                          fontWeight: 700,
                          letterSpacing: "-0.03em",
                          color: "#f0f6ff",
                          lineHeight: 1.1,
                          marginBottom: 6,
                        }}
                      >
                        {animal.name}
                      </h2>
                      <p
                        style={{
                          fontSize: "0.75rem",
                          color: "rgba(168,200,230,0.5)",
                          fontWeight: 400,
                          lineHeight: 1.5,
                          maxWidth: 280,
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {animal.tagline}
                      </p>
                    </div>
                  </div>
                </Link>
              </AnimateIn>
            );
          })}
        </div>
      </section>
    </main>
  );
}

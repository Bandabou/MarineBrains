import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { animals, getAnimal } from "@/lib/animals";
import AnimateIn from "@/components/AnimateIn";

interface PageProps {
  params: Promise<{ animal: string }>;
}

export async function generateStaticParams() {
  return animals.map((a) => ({ animal: a.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { animal: slug } = await params;
  const animal = getAnimal(slug);
  if (!animal) return { title: "Not Found" };
  return {
    title: `${animal.name} — Marine Brains`,
    description: animal.description,
  };
}

export default async function AnimalPage({ params }: PageProps) {
  const { animal: slug } = await params;
  const animal = getAnimal(slug);
  if (!animal) notFound();

  const currentIdx = animals.findIndex((a) => a.slug === slug);
  const prevAnimal = currentIdx > 0 ? animals[currentIdx - 1] : null;
  const nextAnimal = currentIdx < animals.length - 1 ? animals[currentIdx + 1] : null;

  const chapterNum = String(currentIdx + 1).padStart(2, "0");
  const totalNum   = String(animals.length).padStart(2, "0");

  const sections = [
    { id: "overview",  title: "Overview",              body: animal.overview },
    { id: "anatomy",   title: "Brain Anatomy",          body: animal.brainAnatomy },
    { id: "behaviour", title: "Behaviour & Intelligence", body: animal.behaviorAndIntelligence },
  ];

  return (
    <main style={{ position: "relative", minHeight: "100vh" }}>

      {/* ── Full-bleed hero photo ── */}
      <section
        style={{
          position: "relative",
          height: "78vh",
          minHeight: 520,
          overflow: "hidden",
        }}
      >
        <Image
          src={animal.pageImage}
          alt={animal.name}
          fill
          priority
          style={{ objectFit: "cover", objectPosition: "center 40%" }}
        />

        {/* Gradients */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(4,11,25,0.35) 0%, rgba(4,11,25,0.45) 50%, rgba(4,11,25,0.98) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse 80% 50% at 50% 0%, ${animal.accentColor}14 0%, transparent 65%)`,
          }}
        />

        {/* Back nav — top left */}
        <div
          style={{
            position: "absolute",
            top: 80,
            left: 24,
            zIndex: 10,
          }}
        >
          <Link
            href="/animals"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: "0.75rem",
              fontWeight: 500,
              letterSpacing: "0.06em",
              color: "rgba(255,255,255,0.4)",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M10 7H2M6 3L2 7l4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            All animals
          </Link>
        </div>

        {/* Chapter — top right */}
        <div
          style={{
            position: "absolute",
            top: 80,
            right: 24,
            zIndex: 10,
            fontSize: "0.6875rem",
            fontWeight: 600,
            letterSpacing: "0.2em",
            color: "rgba(255,255,255,0.2)",
            textTransform: "uppercase",
          }}
        >
          {chapterNum} / {totalNum}
        </div>

        {/* Name — bottom of hero */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "0 24px 52px",
            zIndex: 10,
            maxWidth: 1200,
            margin: "0 auto",
          }}
        >
          <p
            style={{
              fontSize: "0.6875rem",
              fontWeight: 600,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: animal.accentColor,
              marginBottom: 10,
            }}
          >
            {animal.tagline}
          </p>
          <h1
            style={{
              fontSize: "clamp(3.5rem, 10vw, 8rem)",
              fontWeight: 700,
              lineHeight: 0.88,
              letterSpacing: "-0.045em",
              textTransform: "uppercase",
              color: "#f0f6ff",
              textShadow: `0 0 80px ${animal.accentColor}30`,
            }}
          >
            {animal.name}
          </h1>
        </div>
      </section>

      {/* ── Stats strip ── */}
      <section
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          position: "relative",
          zIndex: 10,
          marginTop: -1,
        }}
      >
        <AnimateIn direction="scale">
          <div className="stat-strip">
            {animal.stats.map((stat) => (
              <div key={stat.label} className="stat-cell">
                <div
                  style={{
                    fontSize: "clamp(1.25rem, 3vw, 1.875rem)",
                    fontWeight: 700,
                    letterSpacing: "-0.03em",
                    color: animal.accentColor,
                    lineHeight: 1,
                    marginBottom: 6,
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: "0.6875rem",
                    color: "rgba(255,255,255,0.3)",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    fontWeight: 500,
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </AnimateIn>
      </section>

      {/* ── Main content ── */}
      <section
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "72px 24px 80px",
          position: "relative",
          zIndex: 10,
          display: "grid",
          gridTemplateColumns: "1fr 340px",
          gap: 48,
          alignItems: "start",
        }}
        className="detail-grid"
      >
        {/* Left: prose sections */}
        <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
          {sections.map((sec, i) => (
            <AnimateIn key={sec.id} delay={i * 100}>
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    marginBottom: 18,
                  }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 1,
                      background: animal.accentColor,
                      opacity: 0.5,
                    }}
                  />
                  <h2
                    style={{
                      fontSize: "0.6875rem",
                      fontWeight: 600,
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      color: animal.accentColor,
                    }}
                  >
                    {sec.title}
                  </h2>
                </div>
                <p className="prose-ocean">{sec.body}</p>
              </div>
            </AnimateIn>
          ))}

          {/* Fun Fact */}
          <AnimateIn delay={300}>
            <div className="fact-box" style={{ padding: "32px 30px" }}>
              <div style={{ position: "relative", zIndex: 1 }}>
                <p
                  style={{
                    fontSize: "0.625rem",
                    fontWeight: 700,
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    color: animal.accentColor,
                    marginBottom: 16,
                  }}
                >
                  Did you know
                </p>
                <p
                  style={{
                    fontSize: "1.1875rem",
                    color: "rgba(240,246,255,0.85)",
                    lineHeight: 1.7,
                    fontWeight: 400,
                  }}
                >
                  {animal.funFact}
                </p>
              </div>
            </div>
          </AnimateIn>
        </div>

        {/* Right: sidebar */}
        <aside style={{ display: "flex", flexDirection: "column", gap: 20, position: "sticky", top: 88 }}>
          <AnimateIn direction="left" delay={200}>
            {/* Description card */}
            <div
              className="glass"
              style={{
                padding: "24px",
                borderColor: `${animal.accentColor}20`,
                marginBottom: 20,
              }}
            >
              <p
                style={{
                  fontSize: "0.875rem",
                  color: "rgba(168,200,230,0.65)",
                  lineHeight: 1.7,
                }}
              >
                {animal.description}
              </p>
            </div>

            {/* Quick stats card */}
            <div
              className="glass"
              style={{
                padding: "24px",
                borderColor: `${animal.accentColor}20`,
              }}
            >
              <p
                style={{
                  fontSize: "0.625rem",
                  fontWeight: 700,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: animal.accentColor,
                  marginBottom: 18,
                }}
              >
                Quick Facts
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {animal.stats.map((stat) => (
                  <div
                    key={stat.label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      paddingBottom: 14,
                      borderBottom: "1px solid rgba(255,255,255,0.05)",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.75rem",
                        color: "rgba(255,255,255,0.3)",
                        fontWeight: 400,
                      }}
                    >
                      {stat.label}
                    </span>
                    <span
                      style={{
                        fontSize: "0.9375rem",
                        fontWeight: 700,
                        color: "#f0f6ff",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </AnimateIn>
        </aside>
      </section>

      {/* ── Navigation between animals ── */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.05)",
          padding: "40px 24px",
          position: "relative",
          zIndex: 10,
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            alignItems: "stretch",
            gap: 12,
          }}
        >
          {prevAnimal ? (
            <Link
              href={`/animals/${prevAnimal.slug}`}
              style={{
                flex: 1,
                textDecoration: "none",
                display: "block",
                maxWidth: 320,
              }}
            >
              <div
                className="glass"
                style={{
                  padding: "20px 22px",
                  borderColor: `${prevAnimal.accentColor}18`,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                  transition: "border-color 0.3s",
                }}
              >
                <span
                  style={{
                    fontSize: "0.625rem",
                    fontWeight: 600,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.2)",
                  }}
                >
                  ← Previous
                </span>
                <span
                  style={{
                    fontSize: "1.125rem",
                    fontWeight: 700,
                    color: prevAnimal.accentColor,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {prevAnimal.name}
                </span>
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: "rgba(255,255,255,0.25)",
                  }}
                >
                  {prevAnimal.tagline}
                </span>
              </div>
            </Link>
          ) : <div style={{ flex: 1 }} />}

          <Link
            href="/animals"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.6875rem",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.2)",
              textDecoration: "none",
              padding: "0 20px",
              transition: "color 0.2s",
            }}
          >
            All
          </Link>

          {nextAnimal ? (
            <Link
              href={`/animals/${nextAnimal.slug}`}
              style={{
                flex: 1,
                textDecoration: "none",
                display: "block",
                maxWidth: 320,
                marginLeft: "auto",
              }}
            >
              <div
                className="glass"
                style={{
                  padding: "20px 22px",
                  borderColor: `${nextAnimal.accentColor}18`,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: 6,
                  textAlign: "right",
                }}
              >
                <span
                  style={{
                    fontSize: "0.625rem",
                    fontWeight: 600,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.2)",
                  }}
                >
                  Next →
                </span>
                <span
                  style={{
                    fontSize: "1.125rem",
                    fontWeight: 700,
                    color: nextAnimal.accentColor,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {nextAnimal.name}
                </span>
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: "rgba(255,255,255,0.25)",
                  }}
                >
                  {nextAnimal.tagline}
                </span>
              </div>
            </Link>
          ) : <div style={{ flex: 1 }} />}
        </div>
      </div>
    </main>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/animals", label: "Animals" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu whenever the route changes
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <nav className="navbar">
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Wordmark */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 9,
            textDecoration: "none",
            zIndex: 210,
            position: "relative",
          }}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <circle cx="11" cy="11" r="10" stroke="#a78bfa" strokeWidth="1.2" />
            <path
              d="M4.5 11 Q7.5 6.5 11 11 Q14.5 15.5 17.5 11"
              stroke="#a78bfa"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
          <span
            style={{
              fontSize: "1rem",
              fontWeight: 700,
              letterSpacing: "-0.025em",
              color: "#f0f4ff",
              fontFamily: "Syne, system-ui, sans-serif",
            }}
          >
            Marine<span style={{ color: "#a78bfa" }}>Brains</span>
          </span>
        </Link>

        {/* Nav links + CTA (desktop) */}
        <div className="navbar-links" style={{ alignItems: "center", gap: 4 }}>
          {LINKS.map(({ href, label }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                style={{
                  position: "relative",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  padding: "6px 16px",
                  borderRadius: 100,
                  color: active ? "#a78bfa" : "rgba(255,255,255,0.5)",
                  textDecoration: "none",
                  transition: "color 0.25s ease, background 0.25s ease",
                  background: active
                    ? "rgba(167,139,250,0.08)"
                    : "transparent",
                }}
                onMouseEnter={(e) => {
                  if (!active) {
                    (e.currentTarget as HTMLElement).style.color =
                      "rgba(255,255,255,0.85)";
                    (e.currentTarget as HTMLElement).style.background =
                      "rgba(255,255,255,0.04)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    (e.currentTarget as HTMLElement).style.color =
                      "rgba(255,255,255,0.5)";
                    (e.currentTarget as HTMLElement).style.background =
                      "transparent";
                  }
                }}
              >
                {label}
                {/* Active underline dot */}
                {active && (
                  <span
                    style={{
                      position: "absolute",
                      bottom: 2,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: 4,
                      height: 4,
                      borderRadius: "50%",
                      background: "#a78bfa",
                      boxShadow: "0 0 8px #a78bfa",
                    }}
                  />
                )}
              </Link>
            );
          })}

          {/* CTA button */}
          <Link
            href="/animals"
            style={{
              fontSize: "0.8125rem",
              fontWeight: 600,
              padding: "8px 20px",
              borderRadius: 100,
              background: "linear-gradient(130deg, #6d28d9, #a78bfa)",
              color: "#f0f4ff",
              textDecoration: "none",
              marginLeft: 8,
              boxShadow: "0 0 20px rgba(167,139,250,0.2)",
              transition: "box-shadow 0.3s ease, transform 0.2s ease",
              letterSpacing: "0.01em",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow =
                "0 0 36px rgba(167,139,250,0.45)";
              (e.currentTarget as HTMLElement).style.transform = "scale(1.04)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow =
                "0 0 20px rgba(167,139,250,0.2)";
              (e.currentTarget as HTMLElement).style.transform = "scale(1)";
            }}
          >
            Explore
          </Link>
        </div>

        {/* Hamburger toggle (mobile only) */}
        <button
          className={`navbar-toggle${menuOpen ? " is-open" : ""}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile menu overlay */}
      <div
        id="mobile-menu"
        className={`navbar-mobile-menu${menuOpen ? " is-open" : ""}`}
      >
        <div className="navbar-mobile-links">
          {LINKS.map(({ href, label }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`navbar-mobile-link${active ? " active" : ""}`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            );
          })}

          <Link
            href="/animals"
            className="navbar-mobile-cta"
            onClick={() => setMenuOpen(false)}
          >
            Explore
          </Link>
        </div>
      </div>
    </nav>
  );
}

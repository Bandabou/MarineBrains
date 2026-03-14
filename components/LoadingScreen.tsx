"use client";

import { useEffect, useState } from "react";
import Lottie from "lottie-react";
import brainAnimation from "@/app/pictures/Braintwo.json";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFading(true);
      setTimeout(() => setVisible(false), 800);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9000,
        background: "#030d1e",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 28,
        opacity: fading ? 0 : 1,
        transition: "opacity 0.8s cubic-bezier(0.16,1,0.3,1)",
        pointerEvents: fading ? "none" : "all",
      }}
    >
      {/* Brain animation */}
      <div style={{ width: 160, height: 160, filter: "drop-shadow(0 0 32px rgba(34,211,238,0.5))" }}>
        <Lottie
          animationData={brainAnimation}
          loop
          autoplay
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Wordmark */}
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontSize: "1.125rem",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "#f0f6ff",
          }}
        >
          Marine<span style={{ color: "#a78bfa" }}>Brains</span>
        </div>
        <div
          style={{
            marginTop: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            fontSize: "0.6875rem",
            fontWeight: 500,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.25)",
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: 4,
              height: 4,
              borderRadius: "50%",
              background: "#a78bfa",
              animation: "pulse-glow 1.5s ease-in-out infinite",
            }}
          />
          Diving deep
        </div>
      </div>

      {/* Progress bar */}
      <div
        style={{
          width: 120,
          height: 1,
          background: "rgba(255,255,255,0.06)",
          borderRadius: 1,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            background: "linear-gradient(90deg, #7c3aed, #a78bfa)",
            animation: "load-progress 2.2s cubic-bezier(0.4,0,0.2,1) forwards",
          }}
        />
      </div>

      <style>{`
        @keyframes load-progress {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </div>
  );
}

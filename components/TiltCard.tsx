"use client";

import { useRef, ReactNode, CSSProperties } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  accentColor?: string;
  intensity?: number;
}

export default function TiltCard({
  children,
  className = "",
  style = {},
  accentColor = "#00e5ff",
  intensity = 8,
}: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotY = ((x - cx) / cx) * intensity;
    const rotX = -((y - cy) / cy) * intensity;
    card.style.transform = `perspective(1200px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(8px)`;
    card.style.transition = "transform 0.05s linear";
    if (glow) {
      const gx = (x / rect.width) * 100;
      const gy = (y / rect.height) * 100;
      glow.style.background = `radial-gradient(circle at ${gx}% ${gy}%, ${accentColor}22 0%, transparent 65%)`;
      glow.style.opacity = "1";
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card) return;
    card.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
    card.style.transition = "transform 0.6s cubic-bezier(0.23,1,0.32,1)";
    if (glow) glow.style.opacity = "0";
  };

  return (
    <div
      ref={cardRef}
      className={className}
      style={{ ...style, transformStyle: "preserve-3d", willChange: "transform", position: "relative" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Moving highlight */}
      <div
        ref={glowRef}
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          opacity: 0,
          transition: "opacity 0.2s ease",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />
      <div style={{ position: "relative", zIndex: 2 }}>{children}</div>
    </div>
  );
}

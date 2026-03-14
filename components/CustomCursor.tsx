"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only on pointer devices
    if (window.matchMedia("(hover: none)").matches) return;

    const el = cursorRef.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      el.style.left = e.clientX + "px";
      el.style.top  = e.clientY + "px";
    };

    const onEnter = () => el.classList.add("cursor-hover");
    const onLeave = () => el.classList.remove("cursor-hover");

    window.addEventListener("mousemove", onMove, { passive: true });

    const attach = () => {
      document.querySelectorAll("a, button").forEach((node) => {
        node.addEventListener("mouseenter", onEnter);
        node.addEventListener("mouseleave", onLeave);
      });
    };

    attach();
    const obs = new MutationObserver(attach);
    obs.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      obs.disconnect();
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      style={{
        position: "fixed",
        pointerEvents: "none",
        zIndex: 9999,
        transform: "translate(-50%, -50%)",
        width: 20,
        height: 20,
        borderRadius: "50%",
        border: "1.5px solid rgba(34,211,238,0.7)",
        transition: "width 0.2s ease, height 0.2s ease, border-color 0.2s ease",
      }}
      id="custom-cursor"
    />
  );
}

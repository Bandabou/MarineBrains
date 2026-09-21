"use client";

import { useEffect, useRef, useState } from "react";
import { useLottie } from "lottie-react";

function JellyfishAnimation({ animationData }: { animationData: object }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { View, play, pause } = useLottie<"svg">(
    {
      animationData,
      renderer: "svg",
      loop: true,
      autoplay: true,
      style: { width: "100%", height: "100%" },
    }
  );

  // Only animate while the jellyfish is actually on screen and the tab is visible.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const sync = (visible: boolean) => {
      if (visible && !document.hidden) play();
      else pause();
    };

    const io = new IntersectionObserver(
      ([entry]) => sync(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);

    const onVisibility = () => sync(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [play, pause]);

  return (
    <div ref={containerRef} style={{ width: "100%", height: "100%" }}>
      {View}
    </div>
  );
}

export default function JellyfishLottie() {
  const [animationData, setAnimationData] = useState<object | null>(null);

  // Fetch the (large) animation JSON off the main JS bundle, after mount.
  useEffect(() => {
    let cancelled = false;
    fetch("/lottie/jellyfish.json")
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setAnimationData(data);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!animationData) {
    // Lightweight placeholder — avoids layout shift while the JSON loads.
    return <div style={{ width: "100%", height: "100%" }} />;
  }

  return <JellyfishAnimation animationData={animationData} />;
}

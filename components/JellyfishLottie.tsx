"use client";

import Lottie from "lottie-react";
import jellyfishAnimation from "@/app/pictures/Jellyfish.json";

export default function JellyfishLottie() {
  return (
    <Lottie
      animationData={jellyfishAnimation}
      loop
      autoplay
      style={{ width: "100%", height: "100%" }}
    />
  );
}

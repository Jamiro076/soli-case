"use client";

import { useState, useEffect } from "react";

const UNREST = ["Onrust", "Spanning", "Onduidelijkheid", "Overbelasting"];
const DIRECTION = ["Rust", "Structuur", "Richting"];
const UNREST_DURATION_MS = 2200;
const DIRECTION_DURATION_MS = 2800;
const PAUSE_BEFORE_DIRECTION_MS = 800;

export function HeroTransform() {
  const [phase, setPhase] = useState<"unrest" | "direction">("unrest");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const list = phase === "unrest" ? UNREST : DIRECTION;
    const duration = phase === "unrest" ? UNREST_DURATION_MS : DIRECTION_DURATION_MS;
    const id = setInterval(() => {
      setIndex((i) => {
        if (i >= list.length - 1) {
          if (phase === "unrest") {
            setTimeout(() => setPhase("direction"), PAUSE_BEFORE_DIRECTION_MS);
            return 0;
          }
          setTimeout(() => {
            setPhase("unrest");
            setIndex(0);
          }, PAUSE_BEFORE_DIRECTION_MS);
          return 0;
        }
        return i + 1;
      });
    }, duration);
    return () => clearInterval(id);
  }, [phase, index]);

  const words = phase === "unrest" ? UNREST : DIRECTION;
  const isDirection = phase === "direction";

  return (
    <div className="hero-transform" aria-live="polite" aria-atomic="true">
      {words.map((word, i) => (
        <span
          key={`${phase}-${word}-${i}`}
          className={`hero-transform__word ${i === index ? "hero-transform__word--visible" : ""} ${isDirection ? "hero-transform__word--direction" : ""}`}
          aria-hidden={i !== index}
        >
          {word}
        </span>
      ))}
    </div>
  );
}

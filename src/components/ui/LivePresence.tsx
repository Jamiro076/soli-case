"use client";

import { useState, useEffect } from "react";

const WORDS = [
  "Aanwezig",
  "Oriënteren",
  "Structuur brengen",
  "Kaders bewaken",
  "Verbinding houden",
];

const INTERVAL_MS = 4000;

export function LivePresence() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % WORDS.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Status: ${WORDS[index]}`}
      style={{
        position: "fixed",
        top: "4rem",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 40,
        fontSize: "0.75rem",
        fontWeight: 500,
        letterSpacing: "0.05em",
        textTransform: "uppercase",
        color: "var(--primary)",
        opacity: 0.7,
        transition: "opacity 0.4s ease",
        pointerEvents: "none",
      }}
    >
      {WORDS[index]}
    </div>
  );
}

"use client";

import { useState, useEffect, useRef } from "react";

const CHAOS_WORDS = ["Onrust", "Spanning", "Complexiteit", "Onduidelijkheid", "Overbelasting"];
const RESOLVED_WORDS = ["Rust", "Structuur", "Richting"];
const CHAOS_DURATION_MS = 5500;
const MAGNET_DURATION_MS = 3200;
const SCROLL_THRESHOLD = 0.12;

export function HeroStage() {
  const [phase, setPhase] = useState<"chaos" | "magnet" | "resolved">("chaos");
  const stageRef = useRef<HTMLDivElement>(null);
  const hasStartedMagnet = useRef(false);

  useEffect(() => {
    const t = setTimeout(() => {
      if (hasStartedMagnet.current) return;
      hasStartedMagnet.current = true;
      setPhase("magnet");
    }, CHAOS_DURATION_MS);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (phase !== "magnet") return;
    const t = setTimeout(() => setPhase("resolved"), MAGNET_DURATION_MS);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    const el = stageRef.current?.closest(".landing-hero");
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const progress = 1 - rect.top / (window.innerHeight * 0.8);
      if (progress >= SCROLL_THRESHOLD && phase === "chaos" && !hasStartedMagnet.current) {
        hasStartedMagnet.current = true;
        setPhase("magnet");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [phase]);

  return (
    <div
      ref={stageRef}
      className={`hero-stage ${phase === "chaos" ? "hero-stage--chaos" : ""} ${phase === "magnet" ? "hero-stage--magnet" : ""} ${phase === "resolved" ? "hero-stage--resolved" : ""}`}
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="hero-stage__bg" aria-hidden>
        <span className="hero-stage__particle hero-stage__particle--1" />
        <span className="hero-stage__particle hero-stage__particle--2" />
        <span className="hero-stage__particle hero-stage__particle--3" />
        <span className="hero-stage__particle hero-stage__particle--4" />
        <span className="hero-stage__particle hero-stage__particle--5" />
        <span className="hero-stage__shape hero-stage__shape--1" />
        <span className="hero-stage__shape hero-stage__shape--2" />
        <span className="hero-stage__line hero-stage__line--1" />
        <span className="hero-stage__line hero-stage__line--2" />
      </div>
      {CHAOS_WORDS.map((word, i) => (
        <span
          key={`chaos-${word}-${i}`}
          className={`hero-stage__word hero-stage__word--chaos hero-stage__word--chaos-${i + 1}`}
        >
          {word}
        </span>
      ))}
      <div className="hero-stage__resolved">
        {RESOLVED_WORDS.map((word, i) => (
          <span
            key={`resolved-${word}-${i}`}
            className={`hero-stage__word hero-stage__word--resolved hero-stage__word--resolved-${i + 1}`}
          >
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}

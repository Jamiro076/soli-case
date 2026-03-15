"use client";

import { useEffect, useRef, useState } from "react";

const FLOATING_WORDS = ["Onrust", "Spanning", "Onzekerheid", "Overbelasting"];

export function HeroCinematic() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollPhase, setScrollPhase] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const hero = containerRef.current?.closest(".landing-hero");
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const viewH = window.innerHeight;
      if (rect.bottom < 0) {
        setScrollPhase(1);
        return;
      }
      const t = 1 - Math.max(0, rect.bottom / (viewH * 0.8));
      setScrollPhase(Math.min(1, t * 1.2));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={containerRef} className="hero-cinematic" aria-hidden>
      <div className="hero-cinematic__shapes">
        <div className="hero-cinematic__shape hero-cinematic__shape--1" />
        <div className="hero-cinematic__shape hero-cinematic__shape--2" />
        <div className="hero-cinematic__shape hero-cinematic__shape--3" />
      </div>
      <div className={`hero-cinematic__words ${scrollPhase > 0.3 ? "hero-cinematic__words--morph" : ""}`} data-phase={scrollPhase}>
        {FLOATING_WORDS.map((word, i) => {
          const positions = [[15, 25], [75, 20], [80, 60], [20, 70]];
          const [x, y] = positions[i];
          const converge = scrollPhase > 0.2 ? Math.min(1, (scrollPhase - 0.2) / 0.35) : 0;
          const cx = x + (50 - x) * converge;
          const cy = y + (50 - y) * converge;
          const scale = 1 - scrollPhase * 0.6;
          const opacity = scrollPhase > 0.55 ? Math.max(0, 1 - (scrollPhase - 0.55) / 0.25) : 1;
          return (
            <span
              key={word}
              className="hero-cinematic__word"
              style={{
                ["--i" as string]: i,
                left: `${cx}%`,
                top: `${cy}%`,
                opacity,
                transform: `translate(-50%, -50%) scale(${scale})`,
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
      <div className="hero-cinematic__float-elements">
        <span className="hero-cinematic__dot hero-cinematic__dot--1" />
        <span className="hero-cinematic__dot hero-cinematic__dot--2" />
        <span className="hero-cinematic__line hero-cinematic__line--1" />
      </div>
    </div>
  );
}

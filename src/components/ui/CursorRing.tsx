"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR = "a, button, [role='button'], .experience-card, .usp-card, .situation-card, .training-card, .journey-phase, .magnetic-card";

export function CursorRing() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [canShow, setCanShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || "ontouchstart" in window) return;
    setCanShow(true);
  }, []);

  useEffect(() => {
    if (!canShow) return;
    const ring = ringRef.current;
    if (!ring) return;

    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible((v) => v || true);
    };

    const onOver = (e: Event) => {
      if ((e.target as Element).closest(INTERACTIVE_SELECTOR)) setHovering(true);
    };
    const onOut = (e: Event) => {
      const related = (e as MouseEvent).relatedTarget as Element | null;
      if (!related?.closest(INTERACTIVE_SELECTOR)) setHovering(false);
    };

    const raf = () => {
      x = lerp(x, targetX, 0.15);
      y = lerp(y, targetY, 0.15);
      ring.style.transform = `translate(${x}px, ${y}px)`;
      requestAnimationFrame(raf);
    };
    const id = requestAnimationFrame(raf);

    document.addEventListener("mousemove", onMove, { passive: true });
    document.body.addEventListener("mouseover", onOver);
    document.body.addEventListener("mouseout", onOut);

    return () => {
      cancelAnimationFrame(id);
      document.removeEventListener("mousemove", onMove);
      document.body.removeEventListener("mouseover", onOver);
      document.body.removeEventListener("mouseout", onOut);
    };
  }, [canShow]);

  if (!canShow) return null;

  return (
    <div
      ref={ringRef}
      className="cursor-ring"
      aria-hidden
      data-hover={hovering ? "true" : "false"}
    />
  );
}

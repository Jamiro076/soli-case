"use client";

import { useRef, useState, useCallback } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  extra?: React.ReactNode;
};

export function MagneticCard({ children, className = "", extra }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("");

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const tiltX = y * 3;
    const tiltY = -x * 3;
    setTransform(`perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px) translateZ(0)`);
  }, []);

  const onMouseLeave = useCallback(() => {
    setTransform("");
  }, []);

  return (
    <div
      ref={ref}
      className={`magnetic-card ${className}`}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ transform: transform || undefined }}
    >
      {children}
      {extra && <div className="magnetic-card__extra">{extra}</div>}
    </div>
  );
}

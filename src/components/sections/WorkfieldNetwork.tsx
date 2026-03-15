"use client";

import { useState, useEffect, useRef } from "react";

const CENTER_ID = "solidcare";
const OUTER_NODES = [
  { id: "gezin", label: "Gezin", preview: "Thuissituatie onder spanning.\nCommunicatie loopt vast.\nBegeleiding richt zich eerst op rust en structuur." },
  { id: "school", label: "School", preview: "School ervaart onrust in gedrag.\nAfspraken worden onduidelijk.\nBegeleiding brengt structuur tussen school en gezin." },
  { id: "gemeente", label: "Gemeente", preview: "Gemeente zoekt passende inzet binnen het kader.\nSolidCare sluit aan met praktijkervaring en duidelijke rapportage." },
  { id: "team", label: "Team", preview: "Samenwerking met andere professionals.\nSolidCare bewaakt structuur en stabiliteit." },
  { id: "omgeving", label: "Omgeving", preview: "Invloeden uit sociale omgeving spelen mee.\nBegeleiding kijkt naar het volledige systeem." },
];

// Layout: center (200,140). Top: school (200,50). Row: gezin (80,140), center, team (320,140). Bottom: gemeente (120,220), omgeving (280,220)
const NODE_POS: Record<string, { x: number; y: number }> = {
  [CENTER_ID]: { x: 200, y: 140 },
  gezin: { x: 80, y: 140 },
  school: { x: 200, y: 50 },
  team: { x: 320, y: 140 },
  gemeente: { x: 120, y: 220 },
  omgeving: { x: 280, y: 220 },
};

const VIEWBOX = { w: 400, h: 280 };

function curvePath(from: { x: number; y: number }, to: { x: number; y: number }) {
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const qx = from.x + dx * 0.5 + (Math.abs(dy) > 20 ? 20 : 0);
  const qy = from.y + dy * 0.5 + (Math.abs(dx) > 20 ? 15 : 0);
  return `M ${from.x} ${from.y} Q ${qx} ${qy} ${to.x} ${to.y}`;
}

export function WorkfieldNetwork() {
  const ref = useRef<HTMLElement>(null);
  const [hoverNode, setHoverNode] = useState<string | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("in-view");
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const center = NODE_POS[CENTER_ID];
  if (!center) return null;

  return (
    <section ref={ref} className="workfield-network animate-in" aria-labelledby="workfield-heading">
      <div className="container">
        <p id="workfield-heading" className="workfield-network__label">Netwerk</p>
        <h2 className="workfield-network__title">Waar het speelt</h2>
        <p className="workfield-network__subtext">
          Situaties ontstaan nooit op één plek.
          SolidCare beweegt tussen gezin school organisaties en gemeente om overzicht en richting te brengen.
        </p>
        <div className="workfield-network__stage" data-hovered={hoverNode || ""}>
          <svg className="workfield-network__svg" viewBox={`0 0 ${VIEWBOX.w} ${VIEWBOX.h}`} aria-hidden>
            <defs>
              <linearGradient id="lineFlow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#d8d8d8" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#d8d8d8" stopOpacity="1" />
                <stop offset="100%" stopColor="#d8d8d8" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            {OUTER_NODES.map((node) => {
              const from = NODE_POS[node.id];
              if (!from) return null;
              const d = curvePath(from, center);
              return (
                <path
                  key={node.id}
                  className="workfield-network__curve"
                  data-from={node.id}
                  d={d}
                  fill="none"
                  stroke="#d8d8d8"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  style={{ "--connection-i": OUTER_NODES.indexOf(node) } as React.CSSProperties}
                />
              );
            })}
          </svg>
          <ul className="workfield-network__nodes">
            <li
              className="workfield-network__node workfield-network__node--center"
              data-node={CENTER_ID}
              style={{
                "--x": `${(center.x / VIEWBOX.w) * 100}%`,
                "--y": `${(center.y / VIEWBOX.h) * 100}%`,
              } as React.CSSProperties}
              onMouseEnter={() => setHoverNode(CENTER_ID)}
              onMouseLeave={() => setHoverNode(null)}
            >
              <span className="workfield-network__node-label">SolidCare</span>
            </li>
            {OUTER_NODES.map((node, i) => (
              <li
                key={node.id}
                className="workfield-network__node workfield-network__node--outer"
                data-node={node.id}
                data-hovered={hoverNode === node.id ? "true" : undefined}
                data-center-hovered={hoverNode === CENTER_ID ? "true" : undefined}
                style={{
                  "--x": `${(NODE_POS[node.id].x / VIEWBOX.w) * 100}%`,
                  "--y": `${(NODE_POS[node.id].y / VIEWBOX.h) * 100}%`,
                  "--node-i": i,
                } as React.CSSProperties}
                onMouseEnter={() => setHoverNode(node.id)}
                onMouseLeave={() => setHoverNode(null)}
              >
                <span className="workfield-network__node-label">{node.label}</span>
                <div
                  className="workfield-network__preview"
                  role="tooltip"
                  aria-hidden={hoverNode !== node.id}
                >
                  <strong>{node.label}</strong>
                  <p className="workfield-network__preview-text">{node.preview}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

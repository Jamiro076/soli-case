"use client";

import { useEffect, useRef } from "react";

const CARDS = [
  {
    id: "observatie",
    title: "Observatie",
    note: "We kijken scherp naar wat er speelt zonder oordeel.",
  },
  {
    id: "situatie",
    title: "Situatie",
    note: "We begrijpen eerst de context voordat we handelen.",
  },
  {
    id: "analyse",
    title: "Analyse",
    note: "Patronen en kaders worden helder.",
  },
  {
    id: "interventie",
    title: "Interventie",
    note: "We sturen en begeleiden waar nodig.",
  },
];

export function DossierObservation() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("in-view");
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 }
    );
    el.querySelectorAll(".dossier-obs__card").forEach((node) => obs.observe(node));
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="dossier-obs animate-in" aria-labelledby="dossier-obs-heading">
      <div className="container">
        <p id="dossier-obs-heading" className="dossier-obs__label">Proces</p>
        <h2 className="dossier-obs__title">Van waarneming naar handelen</h2>
        <div className="dossier-obs__surface">
          <div className="dossier-obs__cards">
            {CARDS.map((card, i) => (
              <article
                key={card.id}
                className="dossier-obs__card"
                style={{ "--card-i": i } as React.CSSProperties}
              >
                <div className="dossier-obs__card-frame">
                  <h3 className="dossier-obs__card-title">{card.title}</h3>
                  <p className="dossier-obs__card-note">{card.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

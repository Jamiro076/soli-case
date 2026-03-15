"use client";

import { useEffect, useRef } from "react";

const VALUES = [
  {
    title: "Mensgericht",
    body: "De mens staat centraal. We kijken naar wat iemand nodig heeft niet alleen naar regels of protocollen.",
    icon: (
      <svg className="home-value__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    title: "Maatwerk",
    body: "Geen situatie is hetzelfde. Begeleiding wordt afgestemd op wat er werkelijk speelt.",
    icon: (
      <svg className="home-value__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <line x1="4" y1="21" x2="4" y2="14" />
        <line x1="4" y1="10" x2="4" y2="3" />
        <line x1="12" y1="21" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12" y2="3" />
        <line x1="20" y1="21" x2="20" y2="14" />
        <line x1="20" y1="10" x2="20" y2="3" />
        <line x1="1" y1="14" x2="7" y2="14" />
        <line x1="9" y1="8" x2="15" y2="8" />
        <line x1="17" y1="14" x2="23" y2="14" />
      </svg>
    ),
  },
  {
    title: "Vertrouwen",
    body: "We bouwen duurzame relaties met cliënten gezinnen en professionals.",
    icon: (
      <svg className="home-value__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
  {
    title: "Aanwezigheid",
    body: "We zijn er waar het nodig is. Betrouwbaar duidelijk en voorspelbaar.",
    icon: (
      <svg className="home-value__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
];

export function ValuesDossier() {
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
      { rootMargin: "0px 0px -10% 0px", threshold: 0 }
    );
    el.querySelectorAll(".home-value").forEach((node) => obs.observe(node));
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="home-values animate-in" aria-labelledby="home-values-heading">
      <div className="container">
        <div className="home-values__inner">
          <span id="home-values-heading" className="home-values__label">Waarden</span>
          <div className="home-values__dossier">
            <ul className="home-values__list">
              {VALUES.map(({ title, body, icon }) => (
                <li key={title} className="home-value">
                  <div className="home-value__line" />
                  {icon}
                  <h3 className="home-value__title">{title}</h3>
                  <p className="home-value__body">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

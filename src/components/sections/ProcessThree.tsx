"use client";

import { useEffect, useRef } from "react";

const STEPS = [
  { label: "Stap 1", title: "Inzicht", text: "We kijken scherp naar wat er speelt." },
  { label: "Stap 2", title: "Structuur", text: "We brengen kaders, rust en duidelijkheid." },
  { label: "Stap 3", title: "Begeleiding", text: "We blijven aanwezig en sturen bij waar nodig." },
];

export function ProcessThree() {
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
      { rootMargin: "0px 0px -15% 0px", threshold: 0 }
    );
    el.querySelectorAll(".home-process__step").forEach((node) => obs.observe(node));
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="home-process home-process--evolving animate-in" aria-labelledby="home-process-heading">
      <div className="container">
        <p id="home-process-heading" className="eyebrow home-values__label" style={{ marginBottom: "2rem" }}>Onze aanpak</p>
        <div className="home-process__inner">
          {STEPS.map(({ label, title, text }, i) => (
            <article
              key={title}
              className={`home-process__step home-process__step--stage-${i + 1}`}
            >
              <p className="home-process__label">{label}</p>
              <h2 className="home-process__title">{title}</h2>
              <p className="home-process__text">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

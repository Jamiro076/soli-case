"use client";

import { useEffect, useRef } from "react";

const STEPS = [
  {
    num: "1",
    title: "Analyse",
    body: "We starten met een scherpe analyse van de situatie. Wat speelt er? Wie zijn betrokken? Wat is de vraag van de opdrachtgever en wat heeft de cliënt of het gezin nodig? We verzamelen informatie zonder voorbarige conclusies en stemmen af met alle relevante partijen. Op basis daarvan bepalen we of en hoe SolidCare kan aansluiten.",
  },
  {
    num: "2",
    title: "Plan",
    body: "Begeleiding werkt alleen als die aansluit op de leefwereld. We investeren in contact en vertrouwen, zonder de kaders uit het oog te verliezen. We maken afspraken over doelen, grenzen, uren en verantwoordelijkheden. Die afspraken zijn concreet en voor iedereen helder. Jongeren, ouders en opdrachtgevers weten waar zij aan toe zijn. Voorspelbaarheid staat centraal.",
  },
  {
    num: "3",
    title: "Begeleiding",
    body: "In de uitvoering zijn we consequent en betrouwbaar. We doen wat we afspreken en rapporteren waar dat hoort. Begeleiding en toezicht worden ingevuld volgens de gemaakte afspraken, met ruimte voor afstemming wanneer de situatie daarom vraagt. We blijven in verbinding met het netwerk en de opdrachtgever.",
  },
  {
    num: "4",
    title: "Evaluatie",
    body: "We evalueren regelmatig: wat werkt, wat moet anders? Op basis daarvan stellen we bij of bouwen we af. Het doel is dat resultaten worden geborgd—in het gezin, op school of in de vervolgzorg. We dragen zorgvuldig over wanneer onze inzet niet meer nodig is.",
  },
];

export default function WerkwijzePage() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("in-view");
        });
      },
      { rootMargin: "0px 0px -15% 0px", threshold: 0 }
    );
    el.querySelectorAll(".werkwijze-step").forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <main ref={mainRef} className="page">
      <div className="container">
        <h1 className="page-heading">Werkwijze</h1>
        <p className="page-intro" style={{ marginBottom: "0" }}>
          Onze aanpak verloopt in vier duidelijke stappen. Van analyse tot
          borging—structureel, transparant en gericht op duurzaam resultaat.
        </p>

        <div className="werkwijze-path">
          {STEPS.map(({ num, title, body }) => (
            <article key={num} className="werkwijze-step">
              <p className="werkwijze-step__num">Stap {num}</p>
              <h2 className="werkwijze-step__title">{title}</h2>
              <p className="werkwijze-step__body">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

"use client";

import { useEffect, useRef } from "react";

const SITUATIONS = [
  {
    situation: "Een jongere of gezin dat thuis, op school of in de wijk begeleiding nodig heeft.",
    guidance: "Ambulante begeleiding",
    context: "We komen waar het nodig is. Onze begeleiders brengen structuur en nabijheid zonder de regie over te nemen. We werken doelgericht en in afstemming met het netwerk en eventuele andere hulpverleners. Afspraken zijn concreet, haalbaar en evalueerbaar.",
  },
  {
    situation: "Toezicht binnen de zorgcontext met heldere kaders en voorspelbaar gedrag.",
    guidance: "Toezicht binnen zorg",
    context: "Wij observeren, rapporteren en grijpen in waar afspraken of veiligheid dat vereisen. We doen dat met respect voor de cliënt en zonder de relatie te beschadigen. Onze toezichthouders zijn getraind in het werken binnen gedwongen kaders.",
  },
  {
    situation: "Een woongroep, dagbesteding of behandelcontext waar begeleiding en toezicht op maat nodig is.",
    guidance: "Groepsinzet",
    context: "We leveren begeleiding en toezicht op maat. We denken mee over de inrichting van de groep, de dagstructuur en de manier waarop grenzen worden gesteld. Groepsdynamiek vraagt om sturing en rust.",
  },
  {
    situation: "Inzet binnen PGB, WMO of Jeugdwet met afstemming op vraag en wetgeving.",
    guidance: "PGB / WMO / Jeugdwet",
    context: "We sluiten aan op de vraag van de cliënt of het gezin en op de eisen die de wet- en regelgeving stelt. Rapportage en afstemming met opdrachtgevers en gemeenten zijn onderdeel van onze werkwijze. We werken transparant over uren, doelen en resultaten.",
  },
  {
    situation: "Begeleiding of toezicht binnen een verplicht kader, bijvoorbeeld jeugdreclassering of gedwongen hulp.",
    guidance: "Verplicht kader",
    context: "We werken met duidelijke grenzen en afspraken. We zijn eerlijk over wat er van ons wordt verwacht en wat wij van de cliënt verwachten. Die helderheid biedt veiligheid en voorkomt misverstanden.",
  },
  {
    situation: "Ouders en netwerk die ondersteuning nodig hebben bij kaders, communicatie of rust in huis.",
    guidance: "Ondersteuning voor ouders en netwerk",
    context: "We werken naast ouders, niet in hun plaats. Het doel is dat het gezin en het netwerk sterker worden, met begeleiding die geleidelijk kan afnemen wanneer de situatie dat toelaat.",
  },
];

export default function AanbodPage() {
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
      { rootMargin: "0px 0px -10% 0px", threshold: 0 }
    );
    el.querySelectorAll(".page-animate-in").forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <main ref={mainRef} className="page">
      <div className="container">
        <h1 className="page-heading page-animate-in">Aanbod</h1>
        <p className="page-intro page-animate-in" style={{ marginBottom: "2.5rem" }}>
          SolidCare biedt begeleiding, toezicht en ondersteuning in uiteenlopende
          contexten—ambulant, in groepen en binnen formele kaders. Hieronder
          per situatie welk aanbod aansluit.
        </p>

        <div className="situation-grid">
          {SITUATIONS.map(({ situation, guidance, context }, i) => (
            <article
              key={guidance}
              className={`situation-card page-animate-in`}
              style={{ transitionDelay: `${i * 0.05}s` }}
            >
              <p className="situation-card__label">Situatie</p>
              <h2 className="situation-card__situation">{situation}</h2>
              <p className="situation-card__guidance-label">Begeleiding</p>
              <p className="situation-card__guidance">{guidance}</p>
              <div className="situation-card__context">
                {context}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

"use client";

import { useEffect, useRef } from "react";

const WORKSHOPS = [
  {
    title: "Communicatie onder spanning",
    audience: "Ouders",
    text: "Ouders krijgen handvatten voor communicatie onder spanning, het stellen van grenzen en het vasthouden van kaders in lastige situaties. We werken met herkenbare casuïstiek en oefenen concreet gedrag.",
    outcomes: ["Praktische vaardigheden direct toepasbaar thuis", "Grenzen stellen zonder de relatie te beschadigen", "Rust bewaren in escalerende momenten"],
  },
  {
    title: "Groepsdynamiek en teamafstemming",
    audience: "Teams",
    text: "Teams trainen we in groepsdynamiek, onderlinge afstemming en het bewaken van grenzen in groepssettings. Hoe houd je als team één lijn? Hoe reageer je op escalatie?",
    outcomes: ["Eén lijn als team vasthouden", "Escalatie de-escaleren", "Voorbeelden uit de eigen praktijk"],
  },
  {
    title: "Werken binnen verplicht kader",
    audience: "Zorgprofessionals",
    text: "Zorgprofessionals leren werken binnen verplicht kader en toezicht binnen de zorgcontext. Wat mag wel en niet? Hoe rapporteer je eerlijk zonder de relatie te schaden?",
    outcomes: ["Verantwoordelijkheden en grenzen helder", "Rapportage die aansluit op opdrachtgever", "Samenwerking met ketenpartners"],
  },
  {
    title: "Jeugdwet en afstemming met aanbieders",
    audience: "Gemeentelijke partners",
    text: "Voor gemeentelijke partners bieden we verdieping in de jeugdwet, de rol van toezicht en begeleiding, en de afstemming met aanbieders en gezinnen.",
    outcomes: ["Wederzijds begrip en heldere communicatie", "Kaders, doelen en rapportage op één lijn", "Samenwerking met gezinnen en aanbieders"],
  },
];

export default function TrainingenPage() {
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
        <h1 className="page-heading page-animate-in">Trainingen</h1>
        <p className="page-intro page-animate-in" style={{ marginBottom: "2rem" }}>
          SolidCare biedt trainingen voor ouders, teams, zorgprofessionals en
          gemeentelijke partners. Onderwerpen zijn onder meer communicatie onder
          spanning, groepsdynamiek, grenzen stellen en werken binnen verplicht kader.
        </p>

        <div className="training-grid">
          {WORKSHOPS.map(({ title, audience, text, outcomes }) => (
            <article key={title} className="training-card workshop-block page-animate-in">
              <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>{audience}</p>
              <h3>Workshop: {title}</h3>
              <p>{text}</p>
              <div className="workshop-block__outcomes">
                <p className="workshop-block__outcomes-title">Wat deelnemers leren</p>
                <ul>
                  {outcomes.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="editorial-block page-animate-in" style={{ marginTop: "2.5rem" }}>
          <p>
            Alle trainingen zijn op maat in te richten. We stemmen inhoud en
            vorm af op de doelgroep en de vraag. Interesse? Neem contact op
            voor een gesprek over de mogelijkheden.
          </p>
        </div>
      </div>
    </main>
  );
}

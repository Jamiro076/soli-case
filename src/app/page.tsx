"use client";

import { useState, useEffect, useRef } from "react";
import { HeroStage } from "../components/sections/HeroStage";
import { WorkfieldNetwork } from "../components/sections/WorkfieldNetwork";
import { DossierObservation } from "../components/sections/DossierObservation";
import { ValuesDossier } from "../components/sections/ValuesDossier";
import { ProcessThree } from "../components/sections/ProcessThree";

const SERVICES = [
  { title: "Ambulante begeleiding", text: "We komen waar het nodig is: thuis, op school of in de wijk. Onze begeleiders brengen structuur en nabijheid zonder de regie over te nemen." },
  { title: "Groepscontext", text: "In groepssettings leveren we begeleiding en toezicht op maat. We denken mee over de inrichting van de groep en de dagstructuur." },
  { title: "Toezicht", text: "Toezicht binnen de zorgcontext vraagt om heldere kaders. Wij observeren, rapporteren en grijpen in waar afspraken of veiligheid dat vereisen." },
  { title: "Training", text: "We bieden trainingen voor ouders, teams en zorgprofessionals. Onderwerpen: communicatie onder spanning, groepsdynamiek en werken binnen verplicht kader." },
];

export default function HomePage() {
  const mainRef = useRef<HTMLElement>(null);
  const [heroReady] = useState(true);

  useEffect(() => {
    function markInView(node: Element) {
      if (node instanceof HTMLElement) node.classList.add("in-view");
    }
    function isInViewport(node: Element) {
      const rect = node.getBoundingClientRect();
      return rect.top < window.innerHeight + 100;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) markInView(entry.target);
        });
      },
      { rootMargin: "100px 0px 100px 0px", threshold: 0 }
    );

    function setup() {
      const root = document.querySelector(".landing");
      if (!root) return;
      const nodes = root.querySelectorAll(".animate-in");
      nodes.forEach((node) => {
        if (isInViewport(node)) markInView(node);
        obs.observe(node);
      });
      document.documentElement.classList.add("reveal-ready");
    }

    const t = setTimeout(setup, 50);
    return () => {
      clearTimeout(t);
      obs.disconnect();
    };
  }, []);

  return (
    <main ref={mainRef} className="landing">
      {/* 1. Hero with stage: chaos → magnet → resolved */}
      <section className={`landing-hero ${heroReady ? "hero-ready" : ""}`}>
        <div className="landing-hero__inner container">
          <div className={`landing-hero__content ${heroReady ? "hero-animate" : ""}`}>
            <div className="hero-stage-wrap">
              <HeroStage />
            </div>
            <h1 className="landing-hero__headline">
              Begeleiding toezicht en ondersteuning
              die werkelijk aansluit.
            </h1>
            <p className="landing-hero__support">
              SolidCare werkt vanuit praktijkervaring binnen jeugd gezinnen en groepssettings.
              Wij brengen rust structuur en nabijheid waar situaties daarom vragen.
            </p>
            <div className="landing-hero__actions">
              <a href="/contact" className="landing-hero__btn landing-hero__btn--primary">
                Neem contact op
              </a>
              <a href="/aanbod" className="landing-hero__btn landing-hero__btn--secondary">
                Bekijk aanbod
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Workfield network */}
      <WorkfieldNetwork />

      {/* 3. Dossier / observation */}
      <DossierObservation />

      {/* 4. USP Values (existing titles & icons) */}
      <ValuesDossier />

      {/* 5. Process: Inzicht → Structuur → Begeleiding */}
      <ProcessThree />

      {/* 6. Statement (cinematic pause) */}
      <section className="home-statement animate-in home-statement--cinematic">
        <p className="home-statement__line">Rust waar het nodig is.</p>
        <p className="home-statement__sub">Wij sluiten aan op de werkelijkheid van cliënten en hun netwerk—zonder jargon, met oog voor wat er écht speelt.</p>
      </section>

      {/* 7. Services (elevated cards, room for imagery) */}
      <section className="landing-practice landing-practice--elevated animate-in" aria-labelledby="home-services-heading">
        <div className="container landing-practice__wrap">
          <div className="landing-practice__content">
            <p id="home-services-heading" className="landing-practice__eyebrow">Waar we werken</p>
            <h2 className="landing-practice__heading">Diensten</h2>
            <div className="experience-grid home-services-grid">
              {SERVICES.map(({ title, text }) => (
                <div key={title} className="experience-card">
                  <h3 className="experience-card__title">{title}</h3>
                  <p className="experience-card__text">{text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="landing-practice__visual" aria-hidden />
        </div>
      </section>

      {/* CTA */}
      <section className="landing-cta animate-in">
        <div className="container landing-cta__inner">
          <h2 className="landing-cta__heading">Kennismaken met SolidCare</h2>
          <a href="/contact" className="landing-cta__btn">
            Naar contact
          </a>
        </div>
      </section>
    </main>
  );
}

"use client";

import { useEffect, useRef } from "react";

export default function FundamentPage() {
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
        <h1 className="page-heading page-animate-in">Fundament</h1>
        <div className="page-intro page-animate-in">
          <p>
            SolidCare is opgebouwd vanuit praktijkervaring. We kennen situaties
            waarin het gesprek niet genoeg is en <span className="key-phrase">aanwezigheid het verschil
            maakt</span>. Daar brengen wij rust, overzicht en begrenzing, zonder de
            mens uit het oog te verliezen.
          </p>
          <p>
            We werken met duidelijke kaders. Voorspelbaarheid geeft veiligheid.
            Voor jongeren, voor ouders en voor professionals.
          </p>
        </div>

        <section className="insight-frame page-animate-in">
          <h2 className="eyebrow" style={{ marginBottom: "1rem" }}>Praktijk als basis</h2>
          <p>
            Onze aanpak is niet uit de boeken gehaald maar in de praktijk
            gevormd. We hebben gewerkt in jeugdzorg, gezinsbegeleiding en
            groepssettings waar spanning en complexiteit aan de orde van de dag
            zijn. Die ervaring gebruiken we om begeleiding te bieden die
            aansluit op wat er <span className="key-phrase">echt speelt</span>—zonder overbodige theorie, met oog
            voor de mens achter de casus.
          </p>
        </section>

        <section className="line-accent-section page-animate-in">
          <h2>Toezicht en evenwicht</h2>
          <p>
            Toezicht binnen de zorgcontext vraagt om helderheid over rollen en
            verantwoordelijkheden. Wij weten wanneer aanwezigheid nodig is, hoe
            je observeert zonder te veroordelen, en hoe je rapporteert zonder de
            relatie te schaden. <span className="key-phrase">Dat evenwicht is de kern van ons werk.</span>
          </p>
          <p className="margin-note">
            Observeren, rapporteren en de relatie behouden.
          </p>
        </section>

        <section className="insight-frame page-animate-in">
          <h2 className="eyebrow" style={{ marginBottom: "1rem" }}>Settings</h2>
          <p>
            We zijn inzetbaar in zowel gesloten als open settings. In
            geslotenheid gaat het om veiligheid en structuur; in open settings
            om vertrouwen en afspraken. Beide vragen om professionaliteit en
            voorspelbaar gedrag van de begeleider. SolidCare levert dat.
          </p>
        </section>

        <div className="insight-block page-animate-in">
          <p>
            Groepsdynamiek vraagt om sturing. Wij begrijpen hoe groepen werken,
            hoe spanningen ontstaan en hoe je als begeleider rust en kaders
            biedt zonder de groep te breken.
          </p>
        </div>

        <section className="insight-frame page-animate-in">
          <h2 className="eyebrow" style={{ marginBottom: "1rem" }}>Uitvoering</h2>
          <p>
            Professionaliteit staat voorop. We zijn betrouwbaar in afspraken,
            helder in communicatie en integer in de omgang met cliënten en
            opdrachtgevers. Geen half werk, geen vage beloftes—wel <span className="key-phrase">duidelijke
            afbakening</span> en transparante rapportage waar dat nodig is.
          </p>
          <p>
            Duidelijke uitvoering betekent dat we doen wat we zeggen. Kaders
            worden nageleefd, afspraken worden gehonoreerd en waar grenzen
            worden gesteld, staan we erachter. Daardoor ontstaat rust en
            voorspelbaarheid voor iedereen die met ons te maken heeft.
          </p>
        </section>
      </div>
    </main>
  );
}

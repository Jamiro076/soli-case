const ITEMS = [
  {
    title: "Praktijkgedreven expertise",
    body: "Onze aanpak is geworteld in jarenlange ervaring in het veld. We werken vanuit wat werkt in de praktijk, niet alleen uit protocollen.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M16 4v24M8 12l8-8 8 8M8 20l8 8 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="16" cy="16" r="3" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    title: "Nabijheid met duidelijke kaders",
    body: "We zijn dichtbij waar het nodig is, met heldere grenzen en afspraken. Zo ontstaat veiligheid en ruimte voor ontwikkeling.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <rect x="6" y="8" width="20" height="16" rx="1" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M10 14h12M10 18h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Inzetbaar in ambulante en groepssettings",
    body: "Van individuele begeleiding tot groepscontext: we schakelen soepel tussen settings. Dezelfde kwaliteit en visie overal.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <circle cx="10" cy="12" r="3" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="22" cy="12" r="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M13 12h6M16 12v8M12 20h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Samenwerking met gemeenten en ketenpartners",
    body: "We sluiten aan op bestaande structuren en netwerken. Transparante communicatie en duidelijke afstemming staan voorop.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M8 16h4l2 6 2-12 2 6h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4 24h24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export function UspSection() {
  return (
    <section className="landing-usp-section" aria-labelledby="usp-heading">
      <h2 id="usp-heading" className="eyebrow" style={{ marginBottom: "1.5rem" }}>
        Waarom SolidCare
      </h2>
      <ul className="usp-grid">
        {ITEMS.map(({ title, body, icon }, i) => (
          <li key={title} className={`usp-card stagger-${(i % 5) + 1}`}>
            <span className="usp-card__icon">{icon}</span>
            <h3 className="usp-card__title">{title}</h3>
            <p className="usp-card__text">{body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

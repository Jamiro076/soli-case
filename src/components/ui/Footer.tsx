const MERKZIN = "Begeleiding, toezicht en ondersteuning die werkelijk aansluit.";

const FOOTER_LINKS = [
  { label: "Fundament", href: "/fundament" },
  { label: "Aanbod", href: "/aanbod" },
  { label: "Werkwijze", href: "/werkwijze" },
  { label: "Trainingen", href: "/trainingen" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer
      style={{
        marginTop: "auto",
        paddingTop: "3rem",
        paddingBottom: "2rem",
        background: "var(--soft)",
        borderTop: "1px solid var(--line)",
      }}
    >
      <div className="container">
        <div style={{ marginBottom: "2rem" }}>
          <span style={{ fontWeight: 600, fontSize: "1.125rem", color: "var(--text)" }}>
            SolidCare
          </span>
          <p style={{ marginTop: "0.5rem", fontSize: "0.9375rem", color: "var(--text)", opacity: 0.9, maxWidth: "36ch" }}>
            {MERKZIN}
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "2rem 2.5rem" }}>
          <div>
            <p style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", color: "var(--primary)", marginBottom: "0.5rem" }}>
              Contact
            </p>
            <p style={{ fontSize: "0.875rem", color: "var(--text)" }}>E-mail: info@solidcare.nl</p>
            <p style={{ fontSize: "0.875rem", color: "var(--text)", marginTop: "0.25rem" }}>Telefoon: 06-12989924</p>
          </div>
          <nav aria-label="Footer navigatie">
            <p style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", color: "var(--primary)", marginBottom: "0.5rem" }}>
              Navigatie
            </p>
            <ul style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
              {FOOTER_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} style={{ fontSize: "0.875rem", color: "var(--text)" }}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}

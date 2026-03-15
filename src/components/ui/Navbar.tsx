"use client";

import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Fundament", href: "/fundament" },
  { label: "Aanbod", href: "/aanbod" },
  { label: "Werkwijze", href: "/werkwijze" },
  { label: "Trainingen", href: "/trainingen" },
  { label: "Samenwerken", href: "/samenwerken" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="navbar"
      role="banner"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "var(--card-bg)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="container navbar__inner" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: "3.25rem" }}>
        <a href="/" className="navbar__logo" aria-label="SolidCare – naar homepage">
          <img
            src="/logo.png"
            alt="SolidCare Zorg & Begeleiding"
            className="navbar__logo-img"
            width={180}
            height={63}
            fetchPriority="high"
          />
        </a>
        <nav aria-label="Hoofdnavigatie" className="navbar__nav" style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", position: "relative" }}>
          <button
            type="button"
            className="navbar__toggle"
            aria-expanded={open}
            aria-controls="navbar-menu"
            onClick={() => setOpen((v) => !v)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 44,
              height: 44,
              border: "none",
              background: "transparent",
              cursor: "pointer",
              color: "var(--text)",
            }}
          >
            <span aria-hidden style={{ fontSize: "1.25rem", fontWeight: 600 }}>
              {open ? "✕" : "☰"}
            </span>
          </button>
          <ul
            id="navbar-menu"
            className="navbar__menu"
            style={{
              display: open ? "flex" : "none",
              position: "absolute",
              top: "100%",
              left: 0,
              right: 0,
              flexDirection: "column",
              gap: "0.5rem",
              padding: "1rem 1.5rem",
              background: "var(--card-bg)",
              borderBottom: "1px solid var(--border)",
            }}
          >
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  style={{
                    display: "block",
                    padding: "0.5rem 0",
                    fontSize: "0.9375rem",
                    color: "var(--text)",
                    fontWeight: 500,
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <style>{`
        .navbar .navbar__toggle:focus-visible {
          outline: 2px solid var(--accent-primary);
          outline-offset: 2px;
        }
        .navbar .navbar__menu a:focus-visible {
          outline: 2px solid var(--accent-primary);
          outline-offset: 2px;
        }
        .navbar__nav { min-width: 0; }
        .navbar__menu { box-sizing: border-box; }
        @media (min-width: 768px) {
          .navbar__toggle { display: none !important; }
          .navbar__nav { position: static; }
          .navbar__menu {
            display: flex !important;
            position: static !important;
            flex-direction: row !important;
            gap: 0.125rem !important;
            padding: 0 !important;
            border: none !important;
            background: transparent !important;
          }
          .navbar__menu li a {
            padding: 0.4rem 0.5rem !important;
            font-size: 0.8125rem !important;
          }
        }
      `}</style>
    </header>
  );
}

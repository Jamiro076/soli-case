export function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 -1 120 73"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {/* Central square */}
      <rect x="52" y="4" width="16" height="16" fill="#A2B8A0" />
      {/* 8 nodes (diamond): top, right, bottom, left, then diagonals */}
      <circle cx="60" cy="0" r="3" fill="#4E5E5F" />
      <circle cx="76" cy="12" r="3" fill="#4E5E5F" />
      <circle cx="60" cy="24" r="3" fill="#4E5E5F" />
      <circle cx="44" cy="12" r="3" fill="#4E5E5F" />
      <circle cx="68" cy="2" r="3" fill="#4E5E5F" />
      <circle cx="74" cy="18" r="3" fill="#4E5E5F" />
      <circle cx="68" cy="22" r="3" fill="#4E5E5F" />
      <circle cx="46" cy="18" r="3" fill="#4E5E5F" />
      {/* Lines: center to 4 cardinal nodes */}
      <line x1="60" y1="12" x2="60" y2="4" stroke="#4E5E5F" strokeWidth="1.2" />
      <line x1="68" y1="12" x2="60" y2="12" stroke="#4E5E5F" strokeWidth="1.2" />
      <line x1="60" y1="20" x2="60" y2="12" stroke="#4E5E5F" strokeWidth="1.2" />
      <line x1="52" y1="12" x2="60" y2="12" stroke="#4E5E5F" strokeWidth="1.2" />
      {/* Lines: center to diagonal nodes */}
      <line x1="60" y1="12" x2="68" y2="2" stroke="#4E5E5F" strokeWidth="1" />
      <line x1="60" y1="12" x2="74" y2="18" stroke="#4E5E5F" strokeWidth="1" />
      <line x1="60" y1="12" x2="68" y2="22" stroke="#4E5E5F" strokeWidth="1" />
      <line x1="60" y1="12" x2="46" y2="18" stroke="#4E5E5F" strokeWidth="1" />
      {/* Outer octagon connections between adjacent nodes */}
      <line x1="60" y1="0" x2="68" y2="2" stroke="#4E5E5F" strokeWidth="1" />
      <line x1="68" y1="2" x2="76" y2="12" stroke="#4E5E5F" strokeWidth="1" />
      <line x1="76" y1="12" x2="74" y2="18" stroke="#4E5E5F" strokeWidth="1" />
      <line x1="74" y1="18" x2="68" y2="22" stroke="#4E5E5F" strokeWidth="1" />
      <line x1="68" y1="22" x2="60" y2="24" stroke="#4E5E5F" strokeWidth="1" />
      <line x1="60" y1="24" x2="46" y2="18" stroke="#4E5E5F" strokeWidth="1" />
      <line x1="46" y1="18" x2="44" y2="12" stroke="#4E5E5F" strokeWidth="1" />
      <line x1="44" y1="12" x2="60" y2="0" stroke="#4E5E5F" strokeWidth="1" />
      {/* SOLIDCARE */}
      <text
        x="60"
        y="48"
        textAnchor="middle"
        fill="#4E5E5F"
        fontFamily="Outfit, system-ui, sans-serif"
        fontSize="14"
        fontWeight="700"
        letterSpacing="0.08em"
      >
        SOLIDCARE
      </text>
      {/* Zorg & Begeleiding */}
      <text
        x="60"
        y="62"
        textAnchor="middle"
        fill="#9B8263"
        fontFamily="Outfit, system-ui, sans-serif"
        fontSize="8"
        fontWeight="500"
        letterSpacing="0.02em"
      >
        Zorg &amp; Begeleiding
      </text>
    </svg>
  );
}

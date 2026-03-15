"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div
      style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        fontFamily: "system-ui, sans-serif",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "0.5rem" }}>
        Er ging iets mis
      </h1>
      <p style={{ color: "#6B6B6B", marginBottom: "1.5rem" }}>
        De pagina kon niet worden geladen. Probeer het opnieuw.
      </p>
      <button
        type="button"
        onClick={reset}
        style={{
          padding: "0.75rem 1.5rem",
          fontSize: "0.9375rem",
          fontWeight: 500,
          color: "white",
          background: "#6F8A7A",
          border: "none",
          borderRadius: "18px",
          cursor: "pointer",
        }}
      >
        Opnieuw proberen
      </button>
    </div>
  );
}

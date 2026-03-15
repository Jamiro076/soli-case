"use client";

import { useEffect } from "react";

const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap";

export function FontLoader() {
  useEffect(() => {
    if (document.querySelector('link[href*="Outfit"]')) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONT_URL;
    link.media = "print";
    link.onload = () => {
      link.media = "all";
    };
    document.head.appendChild(link);
  }, []);
  return null;
}

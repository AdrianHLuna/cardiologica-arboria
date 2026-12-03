"use client";

import { useEffect } from "react";

/**
 * Publica la altura real del `<header>` (sticky, ocupa espacio en el
 * flujo normal) como la variable CSS `--header-h` en `:root`. Sin esto,
 * un Hero en `min-h-screen` queda `altura_header + 100vh` de alto total,
 * así que el Hero termina más grande que una pantalla y se corta a la
 * mitad en el primer scroll — regla estricta AGENTS.md §5: todo Hero debe
 * medir `min-h-[calc(100dvh-var(--header-h,96px))]`, nunca `min-h-screen`
 * a secas, cuando lo precede un header que ocupa espacio en el flujo.
 * Se re-mide con `ResizeObserver` (cambia entre breakpoints, con la franja
 * de credenciales que solo se muestra en `md:`, y al cargar la fuente).
 */
export default function HeaderHeightVar() {
  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;

    const setVar = () => {
      document.documentElement.style.setProperty("--header-h", `${header.getBoundingClientRect().height}px`);
    };

    setVar();
    const observer = new ResizeObserver(setVar);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return null;
}

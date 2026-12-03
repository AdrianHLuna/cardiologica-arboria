"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

interface PulseRevealCardProps {
  index: number;
  children: ReactNode;
  className?: string;
}

/**
 * Tarjeta de catálogo con reveal propio al entrar en pantalla: la tarjeta
 * se eleva con fade (`translate3d` + opacity) mientras una franja superior
 * color coral se dibuja como un pulso cruzando el ancho de la tarjeta —
 * pares (0, 2, 4…) de izquierda a derecha, impares de derecha a izquierda,
 * mismo principio de alternancia por índice que el resto del proyecto,
 * pero mecanismo propio (franja lineal, no cortina sólida). Se reinicia al
 * salir completamente de pantalla para que el pulso se repita al volver a
 * entrar — animación continuamente viva, no un solo disparo de entrada.
 *
 * 2026-12-02: se añadió un spotlight que seguie al cursor (inspirado en el
 * componente "Bento Grid" encontrado vía 21st.dev, que usa un spotlight
 * de cursor sobre tarjetas de tamaño mixto) — refuerza el mosaico
 * asimétrico de Enfermedades con una señal de hover más rica que un simple
 * cambio de color de borde, sin tocar el mecanismo de reveal existente.
 */
export default function PulseRevealCard({ index, children, className = "" }: PulseRevealCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hovering, setHovering] = useState(false);

  const handleSpotlightMove = (e: MouseEvent<HTMLDivElement>) => {
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--spot-x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    node.style.setProperty("--spot-y", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  const isRtl = index % 2 === 1;
  const delayMs = (index % 3) * 110;

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const frame = requestAnimationFrame(() => {
        setReducedMotion(true);
        setVisible(true);
      });
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
          setVisible(true);
        } else if (!entry.isIntersecting) {
          const rect = entry.boundingClientRect;
          if (rect.bottom <= 0 || rect.top >= window.innerHeight) setVisible(false);
        }
      },
      { threshold: [0, 0.15] }
    );
    observer.observe(node);

    const rect = node.getBoundingClientRect();
    let timer: number | undefined;
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      timer = window.setTimeout(() => setVisible(true), 60);
    }

    return () => {
      observer.disconnect();
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={reducedMotion ? undefined : handleSpotlightMove}
      onMouseEnter={reducedMotion ? undefined : () => setHovering(true)}
      onMouseLeave={reducedMotion ? undefined : () => setHovering(false)}
      style={{
        transform: reducedMotion || visible ? "translate3d(0, 0, 0)" : "translate3d(0, 28px, 0)",
        opacity: reducedMotion || visible ? 1 : 0,
        transition: reducedMotion
          ? "none"
          : `transform 640ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, opacity 480ms ease-out ${delayMs}ms`,
      }}
      className={`relative h-full overflow-hidden rounded-2xl border border-border bg-background ${className}`}
    >
      <span
        aria-hidden="true"
        style={{
          transform: reducedMotion || visible ? "scaleX(1)" : "scaleX(0)",
          transformOrigin: isRtl ? "right" : "left",
          transition: reducedMotion ? "none" : `transform 560ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs + 120}ms`,
        }}
        className="block h-[3px] w-full bg-primary"
      />
      {!reducedMotion && (
        <span
          aria-hidden="true"
          style={{
            background: "radial-gradient(circle at var(--spot-x, 50%) var(--spot-y, 50%), color-mix(in oklch, var(--color-primary) 16%, transparent) 0%, transparent 60%)",
            opacity: hovering ? 1 : 0,
            transition: "opacity 300ms ease-out",
          }}
          className="pointer-events-none absolute inset-0 z-10"
        />
      )}
      {children}
    </div>
  );
}

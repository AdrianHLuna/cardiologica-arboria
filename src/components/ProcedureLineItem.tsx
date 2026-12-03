"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import CardImageHeader from "./CardImageHeader";

interface ProcedureLineItemProps {
  index: number;
  image?: string;
  name: string;
  children: ReactNode;
}

/**
 * Disposición propia para "Servicios" en el Home: lista vertical de
 * procedimientos (no grid, no slider) con el número de orden gigante
 * superpuesto a la imagen y la imagen alternando de lado por índice —
 * encaja con el contenido (estudios/procedimientos secuenciales). Mecanismo
 * de entrada propio, distinto de `PulseRevealCard`: cada fila se desliza
 * horizontalmente desde el lado donde está su imagen, mientras el número
 * de orden aparece con un leve retraso y escala desde más grande hacia su
 * tamaño final (en vez de la franja/pulso usado en Enfermedades).
 */
export default function ProcedureLineItem({ index, image, name, children }: ProcedureLineItemProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const isRtl = index % 2 === 1;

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
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
          setVisible(true);
        } else if (!entry.isIntersecting) {
          const rect = entry.boundingClientRect;
          if (rect.bottom <= 0 || rect.top >= window.innerHeight) setVisible(false);
        }
      },
      { threshold: [0, 0.2] }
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

  const rowTransform = reducedMotion || visible ? "translate3d(0, 0, 0)" : isRtl ? "translate3d(56px, 0, 0)" : "translate3d(-56px, 0, 0)";

  return (
    <div
      ref={containerRef}
      style={{
        transform: rowTransform,
        opacity: reducedMotion || visible ? 1 : 0,
        transition: reducedMotion ? "none" : "transform 680ms cubic-bezier(0.22, 1, 0.36, 1), opacity 520ms ease-out",
      }}
      className={`flex flex-col gap-6 md:items-center md:gap-10 ${isRtl ? "md:flex-row-reverse" : "md:flex-row"}`}
    >
      <div className="relative shrink-0 md:w-[38%]">
        <CardImageHeader src={image} alt={name} aspect="4/3" />
        <span
          aria-hidden="true"
          style={{
            opacity: reducedMotion || visible ? 1 : 0,
            transform: reducedMotion || visible ? "scale(1)" : "scale(1.4)",
            transition: reducedMotion ? "none" : "opacity 520ms ease-out 180ms, transform 620ms cubic-bezier(0.22, 1, 0.36, 1) 180ms",
          }}
          className={`font-heading pointer-events-none absolute -top-6 select-none text-7xl font-black text-primary/20 sm:text-8xl ${
            isRtl ? "-right-2 sm:-right-4" : "-left-2 sm:-left-4"
          }`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="md:flex-1">{children}</div>
    </div>
  );
}

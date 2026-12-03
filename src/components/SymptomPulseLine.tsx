"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";

interface SymptomPulseItem {
  id: string;
  slug: string;
  name: string;
}

interface SymptomPulseLineProps {
  symptoms: SymptomPulseItem[];
}

const SEGMENT = 290;
const BASELINE = 90;
const SPIKE = 55;
const VIEW_HEIGHT = 180;

/** Vértices del trazo tipo electrocardiograma: un complejo QRS por síntoma. */
function buildEkgPoints(count: number): { x: number; y: number }[] {
  const points: { x: number; y: number }[] = [{ x: 0, y: BASELINE }];
  for (let i = 0; i < count; i++) {
    const x0 = i * SEGMENT;
    points.push({ x: x0 + SEGMENT * 0.3, y: BASELINE });
    points.push({ x: x0 + SEGMENT * 0.38, y: BASELINE + SPIKE * 0.3 });
    points.push({ x: x0 + SEGMENT * 0.46, y: BASELINE - SPIKE });
    points.push({ x: x0 + SEGMENT * 0.54, y: BASELINE + SPIKE * 0.55 });
    points.push({ x: x0 + SEGMENT * 0.62, y: BASELINE });
    points.push({ x: x0 + SEGMENT, y: BASELINE });
  }
  return points;
}

function pointsToPath(points: { x: number; y: number }[], bend: number[]): string {
  return points
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${(p.y + (bend[i] ?? 0)).toFixed(1)}`)
    .join(" ");
}

const BEND_RADIUS = 160;
const BEND_STRENGTH = 16;
const DECAY_MS = 480;

/**
 * Disposición propia para "Síntomas" en el Home: como no llevan imagen, en
 * vez de una nube de pills estática se usa una línea de electrocardiograma
 * real (SVG, un complejo QRS por síntoma) que se dibuja al entrar en
 * pantalla (`stroke-dashoffset` con `pathLength` normalizado, no depende de
 * la geometría real del trazo). Cada síntoma es una parada bajo su propio
 * pico, apareciendo en cascada según el trazo "llega" a su posición — misma
 * familia visual de pulso que `PulseRevealCard`/Hero, pero disposición y
 * mecanismo distintos (línea que se dibuja, no franja ni cortina).
 *
 * 2026-12-02: se añadió interactividad con el cursor (inspirada en el
 * componente "Wave Path" encontrado vía 21st.dev — un trazo SVG que se
 * ondula bajo el mouse y regresa solo a su forma de reposo) — el trazo EKG
 * ahora se curva localmente cerca del cursor en vez de ser un dibujo
 * puramente estático una vez terminado el reveal de scroll, reforzando la
 * identidad de "pulso" con algo que de verdad reacciona al tacto.
 */
export default function SymptomPulseLine({ symptoms }: SymptomPulseLineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const count = symptoms.length;
  const width = count * SEGMENT;
  const points = buildEkgPoints(count);

  const [bend, setBendState] = useState<number[]>(() => points.map(() => 0));
  const bendRef = useRef(bend);
  const decayFrame = useRef<number | null>(null);

  const setBend = useCallback((next: number[]) => {
    bendRef.current = next;
    setBendState(next);
  }, []);

  const handlePointerMove = useCallback(
    (e: PointerEvent<SVGSVGElement>) => {
      if (reducedMotion) return;
      const svg = svgRef.current;
      if (!svg) return;
      if (decayFrame.current !== null) {
        cancelAnimationFrame(decayFrame.current);
        decayFrame.current = null;
      }
      const rect = svg.getBoundingClientRect();
      const scaleX = width / rect.width;
      const mouseX = (e.clientX - rect.left) * scaleX;
      setBend(
        points.map((p) => {
          const dist = Math.abs(p.x - mouseX);
          if (dist > BEND_RADIUS) return 0;
          const falloff = Math.cos((dist / BEND_RADIUS) * (Math.PI / 2));
          return -BEND_STRENGTH * falloff;
        })
      );
    },
    [points, width, reducedMotion, setBend]
  );

  const handlePointerLeave = useCallback(() => {
    const start = performance.now();
    const from = bendRef.current;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / DECAY_MS);
      const ease = 1 - Math.pow(1 - t, 3);
      setBend(from.map((v) => v * (1 - ease)));
      if (t < 1) {
        decayFrame.current = requestAnimationFrame(step);
      } else {
        decayFrame.current = null;
      }
    };
    decayFrame.current = requestAnimationFrame(step);
  }, [setBend]);

  useEffect(() => {
    return () => {
      if (decayFrame.current !== null) cancelAnimationFrame(decayFrame.current);
    };
  }, []);

  const path = pointsToPath(points, bend);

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
      ([entry]) => {
        if (entry && entry.isIntersecting && entry.intersectionRatio >= 0.2) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: [0, 0.2] }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="mx-auto overflow-x-auto pb-6">
      <div className="relative mx-auto" style={{ width, height: 232 }}>
        <svg
          ref={svgRef}
          viewBox={`0 0 ${width} ${VIEW_HEIGHT}`}
          width={width}
          height={VIEW_HEIGHT}
          className="absolute left-0 top-0 touch-none"
          aria-hidden="true"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <line x1={0} y1={BASELINE} x2={width} y2={BASELINE} stroke="var(--color-border)" strokeWidth={1} strokeDasharray="4 6" />
          <path
            d={path}
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth={3}
            strokeLinejoin="round"
            strokeLinecap="round"
            pathLength={100}
            style={{
              strokeDasharray: 100,
              strokeDashoffset: reducedMotion || visible ? 0 : 100,
              transition: reducedMotion ? "none" : "stroke-dashoffset 2400ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
          {symptoms.map((symptom, i) => {
            const x = i * SEGMENT + SEGMENT * 0.46;
            const delay = (i / count) * 2200;
            return (
              <line
                key={symptom.id}
                x1={x}
                y1={BASELINE - SPIKE + 6}
                x2={x}
                y2={VIEW_HEIGHT - 4}
                stroke="var(--color-primary)"
                strokeWidth={1.5}
                style={{
                  opacity: reducedMotion || visible ? 0.45 : 0,
                  transition: reducedMotion ? "none" : `opacity 400ms ease-out ${300 + delay}ms`,
                }}
              />
            );
          })}
        </svg>
        {symptoms.map((symptom, i) => {
          const x = i * SEGMENT + SEGMENT * 0.46;
          const delay = (i / count) * 2200;
          return (
            <Link
              key={symptom.id}
              href={`/sintomas/${symptom.slug}`}
              style={{
                left: x,
                top: VIEW_HEIGHT,
                transform: `translate(-50%, ${reducedMotion || visible ? "0" : "10px"})`,
                opacity: reducedMotion || visible ? 1 : 0,
                transitionDelay: `${300 + delay}ms`,
              }}
              className="absolute whitespace-nowrap rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm transition-[opacity,transform] duration-500 ease-out hover:border-primary hover:text-primary"
            >
              {symptom.name}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import { Phone } from "lucide-react";
import { clinic } from "@/data";
import { trackEvent } from "@/lib/analytics";

interface FloatingButtonsProps {
  context?: string;
}

/** Glifo real de WhatsApp (no un ícono de chat genérico) — SVG inline, sin
 * depender de `react-icons` que el proyecto no instala por defecto. */
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.868-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12.04 0C5.46 0 .12 5.34.12 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.26-1.64a11.86 11.86 0 0 0 5.78 1.47h.005c6.58 0 11.92-5.34 11.92-11.92C23.965 5.34 18.62 0 12.04 0zm0 21.75h-.005a9.82 9.82 0 0 1-5.005-1.37l-.36-.213-3.71.97.99-3.615-.235-.372a9.8 9.8 0 0 1-1.5-5.238c0-5.44 4.43-9.87 9.875-9.87 2.638 0 5.117 1.03 6.982 2.896a9.81 9.81 0 0 1 2.888 6.982c0 5.44-4.43 9.83-9.87 9.83z" />
    </svg>
  );
}

/**
 * Chrome persistente propio (AGENTS.md §1, eje de diversidad obligatorio):
 * píldora de WhatsApp anclada abajo-IZQUIERDA (para no interferir con la
 * "Triada de Pulso" animada en la esquina inferior derecha del Hero; con 3
 * barritas internas animadas tipo pulso, continúa la identidad del sitio)
 * + botón circular de Llamar justo arriba — **corrección 2026-12-02,
 * feedback directo del usuario: el chrome persistente siempre debe llevar
 * ambos botones (WhatsApp real + Llamar), y el ícono de WhatsApp debe ser
 * el glifo real de la marca, nunca un ícono de chat/mensaje genérico
 * (regla project-wide a partir de ahora, ver AGENTS.md §1 / memoria).
 */
export default function FloatingButtons({ context }: FloatingButtonsProps) {
  const cleanWhatsapp = clinic.whatsapp.replace(/\D/g, "");
  const message = context
    ? `Hola, Cardiológica Arboria. Vi su página sobre ${context} y me gustaría agendar una valoración.`
    : "Hola, Cardiológica Arboria. Vi su página web y me gustaría agendar una cita.";
  const whatsappLink = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(message)}`;
  const telLink = `tel:${clinic.phone.replace(/\D/g, "")}`;

  return (
    <div className="fixed bottom-5 left-5 z-50 hidden flex-col items-start gap-3 md:flex">
      <a
        href={telLink}
        aria-label="Llamar al consultorio"
        onClick={() => trackEvent("clic_llamada", { source: "floating" })}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-primary/30 bg-background text-primary shadow-xl transition-transform hover:scale-105"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>
      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackEvent("clic_whatsapp", { source: "floating" })}
        className="flex items-center gap-3 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-xl transition-transform hover:scale-105"
      >
        <span className="flex items-end gap-0.5" aria-hidden="true">
          {[0.5, 1, 0.65].map((h, i) => (
            <span
              key={i}
              className="pulse-bar w-1 rounded-full bg-primary-foreground"
              style={{ height: `${h * 16}px`, animationDelay: `${i * 100}ms` }}
            />
          ))}
        </span>
        <WhatsAppIcon className="h-4 w-4" />
        Agendar por WhatsApp
      </a>
    </div>
  );
}

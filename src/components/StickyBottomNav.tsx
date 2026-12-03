"use client";

import { clinic } from "@/data";
import { trackEvent } from "@/lib/analytics";

/**
 * Chrome persistente propio (AGENTS.md §1): 3 acciones en tercios EXACTOS
 * (33/33/33) — ni el 70/30 original del template, ni ningún dock/cápsula/
 * barra de 2 mitades ya usado en el registro (Jaime=FAB-pill, Ana
 * Laura=dock-3-íconos-centrado, Erwin=7:1:1-vidrio, Miroslava=50/50-flush,
 * Miguel=2-píldoras-separadas). Tercera acción real: enlace directo a
 * Google Maps de la clínica, no solo Llamar/WhatsApp.
 */
export default function StickyBottomNav() {
  const cleanWhatsapp = clinic.whatsapp.replace(/\D/g, "");
  const message = encodeURIComponent("Hola, Cardiológica Arboria. Vi su página web y me gustaría agendar una cita.");

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={`tel:${clinic.phone}`}
        onClick={() => trackEvent("clic_llamar", { source: "sticky_nav" })}
        className="flex min-h-[44px] items-center justify-center bg-ink py-3 text-xs font-semibold text-ink-foreground"
      >
        Llamar
      </a>
      <a
        href={`https://wa.me/${cleanWhatsapp}?text=${message}`}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackEvent("clic_agendar_cita", { source: "sticky_nav" })}
        className="relative flex min-h-[44px] items-center justify-center bg-primary py-3 text-xs font-semibold text-primary-foreground"
      >
        <span className="absolute inset-0 motion-safe:animate-ping bg-primary/50 -z-10" aria-hidden="true" />
        Agendar
      </a>
      <a
        href={clinic.googleMapsUrl}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackEvent("clic_ubicacion", { source: "sticky_nav" })}
        className="flex min-h-[44px] items-center justify-center bg-ink py-3 text-xs font-semibold text-ink-foreground"
      >
        Ubicación
      </a>
    </div>
  );
}

import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { clinic } from "@/data";
import Logo from "./Logo";

interface RelatedItem {
  label: string;
  href: string;
}

interface DetailSidebarProps {
  entityName: string;
  related?: RelatedItem[];
}

/**
 * Sidebar sticky de las vistas de detalle. "Relacionados" con viñeta de
 * punto coral que pulsa solo en la fila activa al hover (`.pulse-bar`
 * reutilizado a escala mínima) — ni tarjetas con borde, ni píldoras
 * envueltas, ni lista con barra de acento ya usadas en el registro.
 */
export default function DetailSidebar({ entityName, related = [] }: DetailSidebarProps) {
  const whatsappLink = `https://wa.me/${clinic.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hola, Cardiológica Arboria. Vi su página sobre ${entityName} y me gustaría agendar una valoración.`
  )}`;

  return (
    <aside className="space-y-5 lg:sticky lg:top-28">
      <div className="rounded-2xl border border-primary/20 bg-ink p-6 text-center text-ink-foreground">
        <Logo tone="dark" className="mx-auto justify-center" />
        <p className="mt-4 text-sm text-ink-foreground/75">
          Cardiológica Arboria atiende {entityName.toLowerCase()}.
        </p>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="mt-5 flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Agendar por WhatsApp
        </a>
        <a
          href={`tel:${clinic.phone}`}
          className="mt-3 flex items-center justify-center gap-2 rounded-full border border-ink-foreground/25 px-5 py-3 text-sm font-semibold text-ink-foreground hover:border-primary hover:text-primary"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Llamar al consultorio
        </a>
      </div>

      <div className="rounded-2xl border border-border bg-surface p-6">
        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <p className="text-sm text-muted-foreground">
            {clinic.address}, {clinic.city}, {clinic.state}
            <br />
            {clinic.schedule}
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <div className="rounded-2xl border border-border bg-background p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Relacionados</p>
          <ul className="mt-3">
            {related.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href as Route}
                  className="group flex items-center justify-between gap-2 border-b border-border/60 py-2.5 text-sm text-foreground last:border-0 hover:text-primary"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50 transition-colors group-hover:bg-primary" />
                    {item.label}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}

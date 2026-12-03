import Link from "next/link";
import type { Route } from "next";
import { clinic } from "@/data";
import { formatClinicCredentials } from "@/lib/credentials";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";

const navItems: { label: string; href: Route }[] = [
  { label: "Inicio", href: "/" },
  { label: "Enfermedades", href: "/enfermedades" },
  { label: "Servicios", href: "/servicios" },
  { label: "Síntomas", href: "/sintomas" },
  { label: "Contacto", href: "/contacto" },
];

/**
 * Header propio: franja superior solo con COFEPRIS de la clínica
 * (centrada, no la franja completa de cédulas de un solo doctor — con 3
 * médicos no tiene sentido mostrar las 9 cédulas aquí, cada una vive en su
 * tarjeta de "Nuestro Equipo"). Fila principal con 3 zonas: IZQUIERDA vacía
 * (deja la columna 1fr como contrapeso para centrar el logo real),
 * CENTRO = wordmark, DERECHA = nav inline + WhatsApp (hamburguesa en móvil).
 */
export default function Header() {
  const whatsappLink = `https://wa.me/${clinic.whatsapp.replace(/\D/g, "")}`;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="hidden bg-ink px-4 py-1 text-center text-xs text-ink-foreground/85 md:block">
        {formatClinicCredentials(clinic)}
      </div>
      <div className="relative mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-3">
        <div aria-hidden="true" />

        <Link href="/" aria-label="Cardiológica Arboria" className="col-start-2 flex items-center justify-self-center">
          <Logo />
        </Link>

        <div className="col-start-3 flex items-center justify-end gap-4">
          <nav aria-label="Principal" className="hidden items-center gap-5 md:flex">
            {navItems.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-sm text-foreground/80 transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="hidden whitespace-nowrap rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground md:inline-block"
          >
            Agendar Cita
          </a>
          <MobileMenu items={navItems} />
        </div>
      </div>
    </header>
  );
}

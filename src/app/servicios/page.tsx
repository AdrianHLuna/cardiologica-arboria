import Link from "next/link";
import type { Metadata } from "next";
import { services } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import CardImageHeader from "@/components/CardImageHeader";
import PulseRevealCard from "@/components/PulseRevealCard";

export const metadata: Metadata = {
  title: "Servicios y Estudios",
  description: "Catálogo de estudios y procedimientos cardiológicos disponibles en Cardiológica Arboria.",
  alternates: { canonical: "/servicios" },
};

export default function ServiciosPage() {
  return (
    <main className="mx-auto max-w-6xl px-4">
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Servicios" }]} />
      <header className="mb-8 pt-4">
        <h1 className="font-heading text-3xl font-bold text-foreground">Servicios y Estudios</h1>
      </header>
      <div className="grid gap-6 pb-16 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <PulseRevealCard key={service.id} index={i}>
            <CardImageHeader src={service.image} alt={service.name} badge={i + 1} />
            <div className="p-5">
              <h2 className="font-heading font-semibold text-foreground">{service.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
              <Link
                href={`/servicios/${service.slug}`}
                className="mt-4 flex items-center justify-between rounded-xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground"
              >
                Ver Ficha del Procedimiento
              </Link>
            </div>
          </PulseRevealCard>
        ))}
      </div>
    </main>
  );
}

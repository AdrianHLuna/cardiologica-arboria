import Link from "next/link";
import type { Metadata } from "next";
import { diseases } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import CardImageHeader from "@/components/CardImageHeader";
import PulseRevealCard from "@/components/PulseRevealCard";

export const metadata: Metadata = {
  title: "Enfermedades que Atendemos",
  description: "Catálogo de enfermedades cardiovasculares atendidas en Cardiológica Arboria, Tuxtla Gutiérrez.",
  alternates: { canonical: "/enfermedades" },
};

export default function EnfermedadesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4">
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Enfermedades" }]} />
      <header className="mb-8 pt-4">
        <h1 className="font-heading text-3xl font-bold text-foreground">Enfermedades que Atendemos</h1>
      </header>
      <div className="grid gap-6 pb-16 sm:grid-cols-2 lg:grid-cols-3">
        {diseases.map((disease, i) => (
          <PulseRevealCard key={disease.id} index={i}>
            <CardImageHeader src={disease.image} alt={disease.name} badge={i + 1} />
            <div className="p-5">
              <h2 className="font-heading font-semibold text-foreground">{disease.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{disease.description.slice(0, 120)}...</p>
              <Link
                href={`/enfermedades/${disease.slug}`}
                className="mt-4 flex items-center justify-between rounded-xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground"
              >
                Ver Guía Médica
              </Link>
            </div>
          </PulseRevealCard>
        ))}
      </div>
    </main>
  );
}

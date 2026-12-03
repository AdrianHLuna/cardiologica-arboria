import Link from "next/link";
import type { Metadata } from "next";
import { symptoms } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import CardImageHeader from "@/components/CardImageHeader";
import PulseRevealCard from "@/components/PulseRevealCard";

export const metadata: Metadata = {
  title: "Síntomas que Evaluamos",
  description: "Catálogo de síntomas cardiovasculares evaluados en Cardiológica Arboria, Tuxtla Gutiérrez.",
  alternates: { canonical: "/sintomas" },
};

export default function SintomasPage() {
  return (
    <main className="mx-auto max-w-6xl px-4">
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Síntomas" }]} />
      <header className="mb-8 pt-4">
        <h1 className="font-heading text-3xl font-bold text-foreground">Síntomas que Evaluamos</h1>
      </header>
      <div className="grid gap-6 pb-16 sm:grid-cols-2 lg:grid-cols-3">
        {symptoms.map((symptom, i) => (
          <PulseRevealCard key={symptom.id} index={i}>
            <CardImageHeader src={symptom.image} alt={symptom.name} badge={i + 1} />
            <div className="p-5">
              <h2 className="font-heading font-semibold text-foreground">{symptom.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{symptom.description.slice(0, 120)}...</p>
              <Link
                href={`/sintomas/${symptom.slug}`}
                className="mt-4 flex items-center justify-between rounded-xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground"
              >
                Ver Orientación Médica
              </Link>
            </div>
          </PulseRevealCard>
        ))}
      </div>
    </main>
  );
}

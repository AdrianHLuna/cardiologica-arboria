import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { diseases, symptoms } from "@/data";
import { generateSymptomSchemas } from "@/lib/schemas";
import StructuredData from "@/components/StructuredData";
import Breadcrumbs from "@/components/Breadcrumbs";
import DetailSidebar from "@/components/DetailSidebar";
import AlarmSignsSection from "@/components/AlarmSignsSection";
import CardImageHeader from "@/components/CardImageHeader";

export const dynamicParams = false;

export function generateStaticParams() {
  return symptoms.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/sintomas/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const symptom = symptoms.find((s) => s.slug === slug);
  if (!symptom) return {};

  return {
    title: symptom.seo.title,
    description: symptom.seo.description,
    keywords: symptom.seo.keywords,
    alternates: { canonical: `/sintomas/${symptom.slug}` },
    openGraph: {
      title: symptom.seo.title,
      description: symptom.seo.description,
      url: `/sintomas/${symptom.slug}`,
      type: "article",
      locale: "es_MX",
    },
  };
}

export default async function SymptomPage(props: PageProps<"/sintomas/[slug]">) {
  const { slug } = await props.params;
  const symptom = symptoms.find((s) => s.slug === slug);
  if (!symptom) notFound();

  const relatedConditions = diseases.filter((d) => symptom.relatedConditions.includes(d.id));
  const related = relatedConditions.map((d) => ({ label: d.name, href: `/enfermedades/${d.slug}` as const }));

  return (
    <>
      <StructuredData data={generateSymptomSchemas(symptom)} />
      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/" },
          { label: "Síntomas", href: "/sintomas" },
          { label: symptom.name },
        ]}
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 lg:grid-cols-[2fr_1fr] lg:items-start">
        <article className="max-w-3xl">
          <header className="mb-6">
            <div className="mb-6 overflow-hidden rounded-2xl">
              <CardImageHeader src={symptom.image} alt={symptom.name} aspect="16/10" />
            </div>
            <h1 className="font-heading text-3xl font-bold">{symptom.name}</h1>
            {symptom.colloquialNames && symptom.colloquialNames.length > 0 && (
              <p className="mt-2 text-sm text-muted-foreground">
                También conocido como: {symptom.colloquialNames.join(", ")}
              </p>
            )}
          </header>

          <section>
            <h2 className="font-heading text-xl font-semibold">¿Qué es {symptom.name.toLowerCase()}?</h2>
            <p className="mt-2 text-muted-foreground">{symptom.description}</p>
          </section>

          <AlarmSignsSection signs={symptom.alarmSigns} />

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold">Causas Posibles</h2>
            <ul className="mt-2 list-inside list-disc text-muted-foreground">
              {symptom.causes.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </section>

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold">¿Por qué consultar?</h2>
            <p className="mt-2 text-muted-foreground">{symptom.whyConsult}</p>
          </section>

          {symptom.faqs && symptom.faqs.length > 0 && (
            <section className="mt-8">
              <h2 className="font-heading text-xl font-semibold">Preguntas Frecuentes</h2>
              <div className="mt-4 space-y-4">
                {symptom.faqs.map((faq, i) => (
                  <div key={i}>
                    <h3 className="font-medium">{faq.question}</h3>
                    <p className="mt-1 text-muted-foreground">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </article>

        <DetailSidebar entityName={symptom.name} related={related} />
      </div>
    </>
  );
}

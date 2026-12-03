import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { diseases, services } from "@/data";
import { generateServiceSchemas } from "@/lib/schemas";
import StructuredData from "@/components/StructuredData";
import Breadcrumbs from "@/components/Breadcrumbs";
import DetailSidebar from "@/components/DetailSidebar";
import CardImageHeader from "@/components/CardImageHeader";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.seo.title,
    description: service.seo.description,
    keywords: service.seo.keywords,
    alternates: { canonical: `/servicios/${service.slug}` },
    openGraph: {
      title: service.seo.title,
      description: service.seo.description,
      url: `/servicios/${service.slug}`,
      type: "article",
      locale: "es_MX",
    },
  };
}

export default async function ServicePage(props: PageProps<"/servicios/[slug]">) {
  const { slug } = await props.params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedConditions = diseases.filter((d) => service.relatedConditions?.includes(d.id));
  const related = relatedConditions.map((d) => ({ label: d.name, href: `/enfermedades/${d.slug}` as const }));

  return (
    <>
      <StructuredData data={generateServiceSchemas(service)} />
      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/" },
          { label: "Servicios", href: "/servicios" },
          { label: service.name },
        ]}
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 lg:grid-cols-[2fr_1fr] lg:items-start">
        <article className="max-w-3xl">
          <header className="mb-6">
            <div className="mb-6 overflow-hidden rounded-2xl">
              <CardImageHeader src={service.image} alt={service.name} aspect="16/10" />
            </div>
            <h1 className="font-heading text-3xl font-bold">{service.name}</h1>
          </header>

          <section>
            <h2 className="font-heading text-xl font-semibold">¿En qué consiste {service.name.toLowerCase()}?</h2>
            <p className="mt-2 text-muted-foreground">{service.longDescription}</p>
          </section>

          {service.technicalSpecs && (
            <section className="mt-8">
              <h2 className="font-heading text-xl font-semibold">Datos Técnicos</h2>
              <dl className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {Object.entries(service.technicalSpecs).map(([key, value]) => (
                  <div key={key} className="rounded-xl bg-surface p-3">
                    <dt className="text-xs uppercase text-muted-foreground">{key}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold">Beneficios</h2>
            <ul className="mt-2 list-inside list-disc text-muted-foreground">
              {service.benefits.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </section>

          {service.postOpRecommendations.length > 0 && (
            <section className="mt-8">
              <h2 className="font-heading text-xl font-semibold">Recomendaciones</h2>
              <ul className="mt-2 list-inside list-disc text-muted-foreground">
                {service.postOpRecommendations.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </section>
          )}

          {service.faqs && service.faqs.length > 0 && (
            <section className="mt-8">
              <h2 className="font-heading text-xl font-semibold">Preguntas Frecuentes</h2>
              <div className="mt-4 space-y-4">
                {service.faqs.map((faq, i) => (
                  <div key={i}>
                    <h3 className="font-medium">{faq.question}</h3>
                    <p className="mt-1 text-muted-foreground">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {service.priceRange && (
            <section className="mt-8 rounded-2xl bg-surface p-5">
              <h2 className="font-heading text-xl font-semibold">Precio</h2>
              <p className="mt-2 text-muted-foreground">{service.priceRange}</p>
            </section>
          )}
        </article>

        <DetailSidebar entityName={service.name} related={related} />
      </div>
    </>
  );
}

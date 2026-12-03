import Link from "next/link";
import { clinic, team, diseases, services, symptoms } from "@/data";
import { generateHomeSchemas } from "@/lib/schemas";
import StructuredData from "@/components/StructuredData";
import CardImageHeader from "@/components/CardImageHeader";
import PulseRevealCard from "@/components/PulseRevealCard";
import ProcedureLineItem from "@/components/ProcedureLineItem";
import SymptomPulseLine from "@/components/SymptomPulseLine";
import HeroPulseBars from "@/components/HeroPulseBars";
import TeamDossier from "@/components/TeamDossier";
import { MessageCircle, Phone, Stethoscope, Users } from "lucide-react";

export default function Home() {
  const whatsappLink = `https://wa.me/${clinic.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hola, Cardiológica Arboria. Me gustaría agendar una consulta."
  )}`;

  return (
    <>
      <StructuredData data={generateHomeSchemas()} />

      {/* Hero: fondo ink, H1 editorial a la izquierda, "Triada de Pulso"
          (3 grupos de barras, uno por doctor) como watermark asimétrico,
          no centrado ni en espejo — primer Hero del proyecto sin foto de
          un único doctor, porque son 3. */}
      <section className="relative flex min-h-[calc(100dvh-var(--header-h,113px))] flex-col overflow-hidden bg-ink text-ink-foreground">
        <div className="pointer-events-none absolute bottom-10 right-6 opacity-70 sm:bottom-16 sm:right-14">
          <HeroPulseBars tone="light" />
        </div>
        <div className="relative z-10 mx-auto flex max-w-6xl flex-1 flex-col justify-center px-4 py-24">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
            <Users className="h-3.5 w-3.5" aria-hidden="true" /> 3 cardiólogos, un mismo consultorio
          </span>
          <h1 className="font-heading mt-6 max-w-2xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Cardiológica Arboria
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-foreground/80">
            Ecocardiografía, cardiología intervencionista y hemodinamia bajo un mismo consultorio en{" "}
            {clinic.city}, {clinic.state}. Diagnóstico claro y seguimiento real del corazón.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Agendar por WhatsApp
            </a>
            <a
              href={`tel:${clinic.phone}`}
              className="flex items-center gap-2 rounded-full border border-ink-foreground/30 px-7 py-4 font-semibold text-ink-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Llamar al consultorio
            </a>
          </div>
        </div>
      </section>

      {/* "Por qué elegirnos": franja cualitativa en vez de cifras
          inventadas (sin pacientes atendidos/años de experiencia reales en
          el intake) — 3 hechos reales sobre la estructura de la clínica. */}
      <section className="border-y border-border bg-surface px-4 py-10">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 text-center sm:grid-cols-3">
          <div>
            <p className="font-heading text-3xl font-bold text-primary">3</p>
            <p className="mt-1 text-sm text-muted-foreground">Cardiólogos bajo un mismo techo</p>
          </div>
          <div>
            <p className="font-heading text-3xl font-bold text-primary">{diseases.length + symptoms.length}</p>
            <p className="mt-1 text-sm text-muted-foreground">Padecimientos y síntomas cardiovasculares atendidos</p>
          </div>
          <div>
            <p className="font-heading text-3xl font-bold text-primary">{services.length}</p>
            <p className="mt-1 text-sm text-muted-foreground">Estudios y procedimientos cardiológicos en un solo lugar</p>
          </div>
        </div>
      </section>

      {/* Nuestro Equipo: ampliada 2026-12-02 (feedback del usuario) — cada
          tarjeta ahora lleva bio real + panel de formación/cédulas, por lo
          que el contenedor pasa de max-w-5xl a max-w-6xl para dar espacio
          real al contenido extra, no solo agrandar visualmente. Interactiva
          (clic expande/activa una tarjeta), con desfase vertical alterno y
          reveal escalonado al entrar en viewport — sin fotos reales ni
          rostros generados con IA de los 3 médicos (AGENTS.md §5). */}
      <section id="equipo" aria-labelledby="equipo-heading" className="bg-ink px-4 py-24 text-ink-foreground">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
              <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" /> Nuestro Equipo
            </span>
            <h2 id="equipo-heading" className="font-heading mt-4 text-2xl font-bold md:text-3xl">
              Tres especialidades, un solo expediente
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-ink-foreground/60">
              Los 3 cardiólogos del consultorio: enfoque clínico, formación y cédulas de cada uno.
            </p>
          </div>
          <div className="mt-14">
            <TeamDossier team={team} />
          </div>
        </div>
      </section>

      {/* Enfermedades: mosaico asimétrico (bento) — una tarjeta destacada
          (la condición más urgente/buscada) ocupa 2x2 y el resto son
          tarjetas estándar alrededor, en vez del grid uniforme de 4
          columnas. Conserva `PulseRevealCard` (es la animación que gustó),
          pero la disposición ya no es "fila de tarjetas" — ver AGENTS.md
          §1, nota de disposición interna 2026-12-02. */}
      <section aria-labelledby="diseases-heading" className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between gap-4">
            <h2 id="diseases-heading" className="font-heading text-2xl font-bold text-foreground md:text-3xl">
              Enfermedades que Atendemos
            </h2>
            <Link href="/enfermedades" className="shrink-0 text-sm font-semibold text-primary hover:underline">
              Ver todas
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4 lg:grid-rows-2">
            {diseases[0] && (
              <PulseRevealCard key={diseases[0].id} index={0} className="col-span-2 row-span-2">
                <CardImageHeader src={diseases[0].image} alt={diseases[0].name} aspect="16/10" badge={1} />
                <div className="p-6">
                  <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary">
                    La más consultada
                  </span>
                  <h3 className="font-heading mt-3 text-xl font-semibold text-foreground md:text-2xl">{diseases[0].name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground md:text-base">{diseases[0].description.slice(0, 160)}…</p>
                  <Link
                    href={`/enfermedades/${diseases[0].slug}`}
                    className="mt-5 inline-flex items-center justify-between gap-3 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
                  >
                    Ver guía médica
                  </Link>
                </div>
              </PulseRevealCard>
            )}
            {diseases.slice(1, 5).map((disease, i) => (
              <PulseRevealCard key={disease.id} index={i + 1}>
                <CardImageHeader src={disease.image} alt={disease.name} badge={i + 2} />
                <div className="p-5">
                  <h3 className="font-heading font-semibold text-foreground">{disease.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{disease.description.slice(0, 90)}…</p>
                  <Link
                    href={`/enfermedades/${disease.slug}`}
                    className="mt-4 flex items-center justify-between rounded-xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground"
                  >
                    Ver guía médica
                  </Link>
                </div>
              </PulseRevealCard>
            ))}
          </div>
        </div>
      </section>

      {/* Servicios: lista vertical tipo "línea de procedimientos" — imagen
          alternando de lado, número de orden gigante superpuesto, mecanismo
          de entrada propio (`ProcedureLineItem`, desliza desde el lado de
          la imagen). Reemplaza el slider horizontal de tarjetas idénticas
          (misma anatomía que Enfermedades metida en un carrusel). */}
      <section aria-labelledby="services-heading" className="bg-surface px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-end justify-between gap-4">
            <h2 id="services-heading" className="font-heading text-2xl font-bold text-foreground md:text-3xl">
              Servicios y Estudios
            </h2>
            <Link href="/servicios" className="shrink-0 text-sm font-semibold text-primary hover:underline">
              Ver todos
            </Link>
          </div>
          <div className="mt-12 space-y-14">
            {services.slice(0, 5).map((service, i) => (
              <ProcedureLineItem key={service.id} index={i} image={service.image} name={service.name}>
                <h3 className="font-heading text-lg font-semibold text-foreground md:text-xl">{service.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground md:text-base">{service.description.slice(0, 140)}…</p>
                <Link
                  href={`/servicios/${service.slug}`}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-medium text-ink-foreground"
                >
                  Ver ficha
                </Link>
              </ProcedureLineItem>
            ))}
          </div>
        </div>
      </section>

      {/* Síntomas: sin foto por diseño — en vez de la nube de pills estática
          anterior, una línea de electrocardiograma real donde cada síntoma
          es una parada bajo su propio complejo QRS (`SymptomPulseLine`),
          coherente con el motivo de "pulso" del sitio pero disposición y
          mecanismo distintos a Enfermedades/Servicios. */}
      <section aria-labelledby="symptoms-heading" className="overflow-x-clip px-4 py-20">
        <div className="mx-auto max-w-6xl text-center">
          <h2 id="symptoms-heading" className="font-heading text-2xl font-bold text-foreground md:text-3xl">
            Síntomas que Evaluamos
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            Cada parada de la línea es un síntoma — desliza para ver el catálogo completo.
          </p>
          <div className="mt-10">
            <SymptomPulseLine symptoms={symptoms.map((s) => ({ id: s.id, slug: s.slug, name: s.name }))} />
          </div>
        </div>
      </section>

      {/* Precio/Pago: sin dato real en el intake — la sección existe
          igual con contenido cualitativo real, nunca una cifra inventada
          (AGENTS.md §1). */}
      <section aria-labelledby="price-heading" className="bg-surface px-4 py-20">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-border bg-background p-8 text-center shadow-sm">
          <h2 id="price-heading" className="font-heading text-2xl font-bold text-foreground md:text-3xl">
            Costo de Consulta y Formas de Pago
          </h2>
          <p className="mt-4 text-muted-foreground">
            El costo de cada consulta y de los estudios varía según el médico y el procedimiento. Escríbenos por
            WhatsApp o llama directamente al consultorio y te confirmamos el costo y las formas de pago
            disponibles antes de tu cita.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
            >
              Preguntar costo por WhatsApp
            </a>
            <a
              href={`tel:${clinic.phone}`}
              className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground"
            >
              Llamar al consultorio
            </a>
          </div>
        </div>
      </section>

      {/* CTA final: reutiliza la "Triada de Pulso" del Hero a baja
          opacidad, nunca 2 blobs genéricos. */}
      <section aria-labelledby="cta-heading" className="relative overflow-hidden bg-ink px-4 py-24 text-center text-ink-foreground">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.12]">
          <HeroPulseBars tone="dark" />
        </div>
        <div className="relative mx-auto max-w-2xl">
          <span className="inline-block rounded-full bg-primary/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
            Agenda tu consulta
          </span>
          <h2 id="cta-heading" className="font-heading mt-4 text-2xl font-bold md:text-3xl">
            Da el siguiente paso en la salud de tu corazón
          </h2>
          <p className="mt-3 text-ink-foreground/80">
            Cardiológica Arboria te acompaña con 3 cardiólogos, diagnósticos claros y estudios reales, sin
            necesidad de cambiar de consultorio.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground shadow-lg"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Agendar por WhatsApp
            </a>
            <a
              href={`tel:${clinic.phone}`}
              className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/30 px-8 py-4 font-semibold text-ink-foreground hover:border-primary hover:text-primary"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Llamar al consultorio
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

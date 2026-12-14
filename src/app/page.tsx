import Image from "next/image";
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
import { ArrowLeftRight, Banknote, CreditCard, MessageCircle, Phone, Stethoscope, Users } from "lucide-react";

export default function Home() {
  const whatsappLink = `https://wa.me/${clinic.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hola, Cardiológica Arboria. Me gustaría agendar una consulta."
  )}`;

  return (
    <>
      <StructuredData data={generateHomeSchemas()} />

      {/* Hero: hero1.jpg (fachada de la clínica) a pantalla completa como
          fondo con velo azul marino para contraste; encima, distribución en
          dos mitades: izquierda con texto editorial y CTAs, derecha con
          hero2.jpg (los 3 cardiólogos de Cardiológica Arboria). */}
      <section className="relative flex min-h-[calc(100dvh-var(--header-h,113px))] items-center overflow-hidden bg-ink text-ink-foreground">
        <Image
          src="/hero1.jpg"
          alt="Fachada del consultorio Cardiológica Arboria en Tuxtla Gutiérrez, Chiapas"
          fill
          preload
          quality={75}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/80 to-ink/60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/35"
        />
        <div className="pointer-events-none absolute bottom-5 right-6 z-0 hidden opacity-35 lg:block">
          <HeroPulseBars tone="light" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:py-20">
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-ink/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary backdrop-blur-sm">
              <Users className="h-3.5 w-3.5" aria-hidden="true" /> 3 cardiólogos, un mismo consultorio
            </span>
            <h1 className="font-heading mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl xl:text-6xl">
              Cardiológica Arboria
            </h1>
            <p className="mt-5 max-w-xl text-base text-ink-foreground/90 sm:text-lg">
              Ecocardiografía, cardiología intervencionista y hemodinamia bajo un mismo consultorio en{" "}
              {clinic.city}, {clinic.state}. Diagnóstico claro y seguimiento real del corazón.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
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
                className="flex items-center gap-2 rounded-full border border-ink-foreground/40 bg-ink/40 px-7 py-4 font-semibold text-ink-foreground backdrop-blur-sm transition-colors hover:border-primary hover:text-primary"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Llamar al consultorio
              </a>
            </div>
          </div>

          <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[2rem] border border-ink-foreground/20 bg-ink/40 shadow-2xl ring-1 ring-white/10">
            <Image
              src="/hero2.jpg"
              alt="Los tres médicos cardiólogos de Cardiológica Arboria en el consultorio"
              fill
              loading="eager"
              fetchPriority="high"
              quality={75}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* "Por qué elegirnos": cifras reales confirmadas por la clínica
          (experiencia de los doctores, pacientes atendidos y equipo certificado;
          sin procedimientos realizados inventados). */}
      <section className="border-y border-border bg-surface px-4 py-10">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 text-center sm:grid-cols-3">
          {(clinic.stats ?? []).map((stat) => (
            <div key={stat.label}>
              <p className="font-heading text-3xl font-bold text-primary">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Nuestro Equipo: los 3 expedientes siempre visibles con tratamiento
          idéntico (foto real de cada cardiólogo + bio + formación/cédulas). */}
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
              Cardiólogos con más de 10 años de experiencia: enfoque clínico, cédulas y certificaciones por consejo.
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

      {/* Precio/Pago: tarifa real de consulta y formas de pago aceptadas
          (seguros médicos omitidos por indicación expresa de la clínica). */}
      <section aria-labelledby="price-heading" className="bg-surface px-4 py-20">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-border bg-background p-8 text-center shadow-sm sm:p-10">
          <h2 id="price-heading" className="font-heading text-2xl font-bold text-foreground md:text-3xl">
            Costo de Consulta y Formas de Pago
          </h2>

          {clinic.consultationPrice && (
            <div className="mt-6">
              <p className="font-heading text-4xl font-bold tracking-tight text-primary sm:text-5xl">
                ${clinic.consultationPrice.toLocaleString("es-MX")}{" "}
                <span className="text-lg font-semibold text-muted-foreground">MXN</span>
              </p>
              <p className="mt-2 text-sm font-medium text-foreground">Consulta de valoración cardiológica</p>
            </div>
          )}

          {clinic.paymentMethods && clinic.paymentMethods.length > 0 && (
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Formas de pago aceptadas
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-2.5">
                {clinic.paymentMethods.map((method) => {
                  const Icon =
                    method.toLowerCase().includes("efectivo")
                      ? Banknote
                      : method.toLowerCase().includes("tarjeta")
                        ? CreditCard
                        : ArrowLeftRight;
                  return (
                    <span
                      key={method}
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground"
                    >
                      <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                      {method}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          <p className="mx-auto mt-6 max-w-xl text-sm text-muted-foreground">
            El costo de estudios y procedimientos cardiológicos adicionales se confirma al agendar tu cita según la
            valoración médica.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:scale-105"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Agendar consulta por WhatsApp
            </a>
            <a
              href={`tel:${clinic.phone}`}
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Llamar al consultorio
            </a>
          </div>
        </div>
      </section>

      {/* CTA final: fondo claro con degradado sutil al azul de marca para
          diferenciarse claramente del Footer (bg-ink) y enmarcar la foto
          luminosa del equipo completo (calltoaction.jpg). */}
      <section
        aria-labelledby="cta-heading"
        className="relative overflow-hidden border-t border-border bg-gradient-to-br from-background via-background to-secondary/[0.09] px-4 py-20 text-foreground sm:py-24"
      >
        <div className="pointer-events-none absolute -bottom-2 right-6 hidden opacity-[0.08] lg:block">
          <HeroPulseBars tone="light" />
        </div>
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="text-center lg:col-span-5 lg:text-left">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
              Agenda tu consulta
            </span>
            <h2 id="cta-heading" className="font-heading mt-4 text-2xl font-bold text-foreground md:text-3xl">
              Da el siguiente paso en la salud de tu corazón
            </h2>
            <p className="mt-3 text-muted-foreground">
              Cardiológica Arboria te acompaña con 3 cardiólogos, diagnósticos claros y estudios reales, sin
              necesidad de cambiar de consultorio.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Agendar por WhatsApp
              </a>
              <a
                href={`tel:${clinic.phone}`}
                className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-background px-7 py-4 font-semibold text-secondary transition-colors hover:border-primary hover:text-primary"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Llamar al consultorio
              </a>
            </div>
          </div>

          <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[2rem] border border-border bg-surface shadow-xl ring-1 ring-secondary/10 lg:col-span-7">
            <Image
              src="/calltoaction.jpg"
              alt="Equipo médico y de atención de Cardiológica Arboria en Tuxtla Gutiérrez"
              fill
              quality={75}
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </section>
    </>
  );
}

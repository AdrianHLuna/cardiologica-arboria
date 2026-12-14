import Image from "next/image";
import { Award, GraduationCap } from "lucide-react";
import type { TeamMember } from "@/types/schema";

interface TeamDossierProps {
  team: TeamMember[];
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter((w) => /^[A-ZÁÉÍÓÚÑ]/.test(w))
    .map((w) => w[0])
    .join("")
    .slice(0, 3);
}

/**
 * Sección "Nuestro Equipo" — los 3 expedientes completos siempre abiertos,
 * apilados verticalmente con TRATAMIENTO IDÉNTICO entre sí (mismo tamaño,
 * mismo borde, mismo peso visual, sin resaltar a ninguno), ahora integrando
 * las fotografías reales de cada médico en proporción 3:2 para mostrar tanto
 * al especialista como su placa de consultorio sin recortes.
 */
export default function TeamDossier({ team }: TeamDossierProps) {
  return (
    <div className="relative space-y-6 lg:pl-5">
      <div
        aria-hidden="true"
        className="absolute top-3 hidden w-[3px] rounded-full bg-primary/40 lg:block lg:bottom-3 lg:left-0"
      />
      {team.map((member, index) => {
        const credentialChips = [
          {
            label: "Céd. Profesional",
            number: member.credentialsProfessional,
            institution: member.credentialsProfessionalInstitution,
          },
          ...(member.credentialsSpecialty
            ? [
                {
                  label: "Céd. Especialidad",
                  number: member.credentialsSpecialty,
                  institution: member.credentialsSpecialtyInstitution ?? "",
                },
              ]
            : []),
        ];

        return (
          <div
            key={member.id}
            className="relative rounded-[2rem] border border-ink-foreground/15 bg-ink-foreground/[0.05] p-6 sm:p-8 lg:p-10"
          >
            <span
              aria-hidden="true"
              className="absolute -left-5 top-10 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-primary bg-ink lg:block"
            />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,300px)_1fr] md:items-center lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-10">
              {member.photo ? (
                <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-ink-foreground/15 bg-ink/40 shadow-lg">
                  <Image
                    src={member.photo}
                    alt={`${member.title} ${member.name}, especialista en ${member.specialty}`}
                    fill
                    quality={75}
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                <div className="flex aspect-[3/2] w-full items-center justify-center rounded-2xl border border-ink-foreground/15 bg-ink/40">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary text-lg font-bold text-primary">
                    {initials(member.name)}
                  </span>
                </div>
              )}

              <div className="min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-heading text-xl font-bold text-ink-foreground sm:text-2xl">
                      {member.title} {member.name}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-primary">{member.specialty}</p>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-ink-foreground/30">
                    {String(index + 1).padStart(2, "0")} / {String(team.length).padStart(2, "0")}
                  </span>
                </div>

                <p className="mt-5 text-base leading-relaxed text-ink-foreground/80">{member.bio}</p>

                <div className="mt-6 border-t border-ink-foreground/10 pt-5">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-ink-foreground/50">
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" /> Formación y cédulas
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {credentialChips.map((chip) => (
                      <span
                        key={chip.label}
                        className="rounded-full border border-ink-foreground/15 bg-ink-foreground/[0.05] px-3 py-1.5 text-xs text-ink-foreground/80"
                      >
                        {chip.label} {chip.number} · {chip.institution}
                      </span>
                    ))}
                  </div>
                  {member.certifications && member.certifications.length > 0 && (
                    <div className="mt-4">
                      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-ink-foreground/50">
                        <Award className="h-3.5 w-3.5 text-primary" aria-hidden="true" /> Certificaciones
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {member.certifications.map((cert) => (
                          <span
                            key={cert}
                            className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs font-medium text-ink-foreground/90"
                          >
                            {cert}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

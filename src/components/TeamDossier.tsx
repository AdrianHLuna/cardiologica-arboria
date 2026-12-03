import { GraduationCap } from "lucide-react";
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
 * Sección "Nuestro Equipo" — tercer ajuste 2026-12-02. El segundo intento
 * (riel selector + panel de un solo foco, vía `mcp__21st__get_component`
 * id 27081 "Feature Tab Switcher") sí resolvió lo de "no sentirse genérico",
 * pero el usuario pidió explícitamente que los 3 médicos se vean al mismo
 * tiempo — "por temas de preferencia que no se malinterprete": con solo uno
 * abierto a la vez, el primero en la lista se percibe como el destacado,
 * y entre 3 socios de una misma clínica eso no es deseable. Se quita el
 * `useState`/selección y se muestran los 3 expedientes completos siempre
 * abiertos, apilados verticalmente con TRATAMIENTO IDÉNTICO entre sí (mismo
 * tamaño, mismo borde, mismo peso visual, sin resaltar a ninguno) — sigue
 * siendo una disposición real distinta de la grilla original (3 columnas
 * iguales lado a lado): aquí son 3 expedientes de ancho completo apilados,
 * cada uno con su propio encabezado de identidad fusionado al cuerpo en
 * vez de una tarjeta compacta separada. El rail de pulso ahora conecta los
 * 3 nodos de forma continua y pareja (ninguno iluminado más que otro),
 * reforzando "equipo" en vez de "selección". Sin fotos reales ni rostros
 * generados con IA de los 3 médicos (AGENTS.md §5); bio y credenciales
 * reales sin cambios respecto a los intentos anteriores.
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
            className="relative rounded-[2rem] border border-ink-foreground/15 bg-ink-foreground/[0.05] p-8 sm:p-10"
          >
            <span
              aria-hidden="true"
              className="absolute -left-5 top-10 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-primary bg-ink lg:block"
            />
            <div className="flex flex-wrap items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-primary text-xs font-bold text-primary">
                {initials(member.name)}
              </span>
              <div className="min-w-0">
                <p className="font-heading text-xl font-bold text-ink-foreground sm:text-2xl">
                  {member.title} {member.name}
                </p>
                <p className="text-sm font-semibold text-primary">{member.specialty}</p>
              </div>
              <span className="ml-auto text-xs font-semibold text-ink-foreground/30">
                {String(index + 1).padStart(2, "0")} / {String(team.length).padStart(2, "0")}
              </span>
            </div>

            <p className="mt-6 text-base leading-relaxed text-ink-foreground/80">{member.bio}</p>

            <div className="mt-8 border-t border-ink-foreground/10 pt-6">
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
              <p className="mt-3 text-[11px] text-ink-foreground/40">
                Espacio reservado para certificados y diplomados — se agregan conforme estén disponibles.
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

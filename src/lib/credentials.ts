import type { ClinicProfile, TeamMember } from "@/types/schema";

/**
 * Caso especial del proyecto: clínica con 3 médicos, no un doctor
 * individual. La franja de credenciales del Header/Footer no puede mostrar
 * las 3 cédulas de los 3 médicos (9 campos) — muestra identidad de la
 * clínica + COFEPRIS (igual que un sitio de un solo doctor), siempre
 * visible, nunca omitido. Las cédulas individuales de cada médico se
 * muestran en su propia tarjeta de "Nuestro Equipo", con el mismo formato
 * exacto que el resto del proyecto: "Céd Prof: NNNNNNNN (SIGLAS)".
 */
export function formatClinicCredentials(clinic: ClinicProfile): string {
  return `${clinic.name} · cofepris:${clinic.cofepris || "En trámite"}`;
}

export function formatTeamMemberCredentials(member: TeamMember): string {
  const parts = [
    `Céd Prof: ${member.credentialsProfessional} (${member.credentialsProfessionalInstitution})`,
  ];
  if (member.credentialsSpecialty) {
    parts.push(
      `Céd Esp: ${member.credentialsSpecialty}${
        member.credentialsSpecialtyInstitution ? ` (${member.credentialsSpecialtyInstitution})` : ""
      }`
    );
  }
  return parts.join(" · ");
}

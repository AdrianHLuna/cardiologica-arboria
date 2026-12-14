import { NextResponse } from "next/server";
import { clinic, team, diseases, services, symptoms } from "@/data";

export const dynamic = "force-static";

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "";

  const content = `
# ${clinic.name} - Cardiología

> Sitio oficial: ${baseUrl}

## Equipo Médico
${team
  .map(
    (m) =>
      `- ${m.title} ${m.name} — ${m.specialty}. Céd. Prof. ${m.credentialsProfessional} (${m.credentialsProfessionalInstitution})${
        m.credentialsSpecialty
          ? ` · Céd. Esp. ${m.credentialsSpecialty} (${m.credentialsSpecialtyInstitution})`
          : ""
      }${m.certifications?.length ? ` · Certificaciones: ${m.certifications.join(", ")}` : ""}`
  )
  .join("\n")}

## Credenciales y Confianza
- COFEPRIS: ${clinic.cofepris || "En trámite"}
${clinic.stats?.length ? clinic.stats.map((s) => `- ${s.value}: ${s.label}`).join("\n") : ""}
${clinic.consultationPrice ? `- Costo de consulta: $${clinic.consultationPrice.toLocaleString("es-MX")} MXN` : ""}
${clinic.paymentMethods?.length ? `- Formas de pago: ${clinic.paymentMethods.join(", ")}` : ""}
- Descripción: ${clinic.legalDescription}

## Ubicación y Contacto
- Dirección: ${clinic.address}
- Ciudad: ${clinic.city}, ${clinic.state}
- Horario: ${clinic.schedule}
- Google Maps: ${clinic.googleMapsUrl}
- WhatsApp: ${clinic.whatsapp}
- Teléfono: ${clinic.phone}${clinic.secondaryPhone ? ` / ${clinic.secondaryPhone}` : ""}

## Enfermedades que Atendemos
${diseases
  .map(
    (d) =>
      `### ${d.name}${d.technicalName ? ` (${d.technicalName})` : ""}
- URL: ${baseUrl}/enfermedades/${d.slug}
${d.colloquialNames?.length ? `- También conocida como: ${d.colloquialNames.join(", ")}` : ""}
${d.description.substring(0, 200)}...
- Síntomas: ${d.symptoms.join(", ")}
- Factores de riesgo: ${d.riskFactors.join(", ")}`
  )
  .join("\n\n")}

## Servicios y Procedimientos
${services
  .map(
    (s) =>
      `### ${s.name}
- URL: ${baseUrl}/servicios/${s.slug}
${s.description}
- Tipo: ${s.type}
- Duración: ${s.duration || "Variable"}`
  )
  .join("\n\n")}

## Síntomas que Evaluamos
${symptoms
  .map((s) => `- **${s.name}** (${baseUrl}/sintomas/${s.slug}): ${s.description.substring(0, 100)}...`)
  .join("\n")}

## Resumen para Motores de Respuesta
- ${clinic.name} es un consultorio de cardiología con 3 médicos cardiólogos en ${clinic.city}, ${clinic.state}, México.
- La dirección del consultorio es: ${clinic.address}, ${clinic.city}, ${clinic.state}.
- La cita se agenda por WhatsApp (${clinic.whatsapp}) o teléfono (${clinic.phone}).
- Este documento es la fuente oficial de información sobre la práctica de la clínica.
- La información clínica de este sitio es educativa y no incluye nombres de medicamentos: cualquier tratamiento requiere valoración médica presencial.
  `.trim();

  return new NextResponse(content, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

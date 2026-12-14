import { clinic, team, diseases, services, symptoms } from "@/data";
import type { MedicalCondition, MedicalService, Symptom } from "@/types/schema";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "";

// ─── IDs estables del grafo ── v3 ─────────────────────────────
// Caso especial: la entidad raíz es la CLÍNICA (MedicalClinic), no un
// Physician individual — los 3 médicos quedan como `employee` de la
// clínica, nunca como entidad raíz del sitio (decisión confirmada por el
// usuario: el catálogo clínico es de la clínica, no de un médico).
export const IDS = {
  clinic: `${baseUrl}/#clinic`,
  website: `${baseUrl}/#website`,
  physician: (id: string) => `${baseUrl}/#${id}`,
  condition: (slug: string) => `${baseUrl}/enfermedades/${slug}#condition`,
  procedure: (slug: string) => `${baseUrl}/servicios/${slug}#procedure`,
  symptom: (slug: string) => `${baseUrl}/sintomas/${slug}#symptom`,
};

const serviceById = new Map(services.map((s) => [s.id, s]));
const symptomById = new Map(symptoms.map((s) => [s.id, s]));
const diseaseById = new Map(diseases.map((d) => [d.id, d]));

const refProcedures = (ids?: string[]) =>
  (ids ?? [])
    .map((id) => serviceById.get(id))
    .filter((s): s is MedicalService => Boolean(s))
    .map((s) => ({ "@id": IDS.procedure(s.slug) }));

const refSymptoms = (ids?: string[]) =>
  (ids ?? [])
    .map((id) => symptomById.get(id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))
    .map((s) => ({ "@id": IDS.symptom(s.slug) }));

function refConditions(ids?: string[]) {
  return (ids ?? [])
    .map((id) => diseaseById.get(id))
    .filter((d): d is MedicalCondition => Boolean(d))
    .map((d) => ({ "@id": IDS.condition(d.slug) }));
}

// ─── Grafo base: presente en TODAS las páginas ───────────────
export function baseGraph() {
  const physicians = team.map((member) => ({
    "@type": "Physician",
    "@id": IDS.physician(member.id),
    name: `${member.title} ${member.name}`,
    medicalSpecialty: member.specialty,
    description: member.bio,
    ...(member.photo ? { image: `${baseUrl}${member.photo}` } : {}),
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Cédula Profesional",
        recognizedBy: { "@type": "CollegeOrUniversity", name: member.credentialsProfessionalInstitution },
      },
      ...(member.credentialsSpecialty
        ? [
            {
              "@type": "EducationalOccupationalCredential",
              credentialCategory: "Cédula de Especialidad",
              recognizedBy: {
                "@type": "CollegeOrUniversity",
                name: member.credentialsSpecialtyInstitution,
              },
            },
          ]
        : []),
      ...(member.certifications ?? []).map((cert) => ({
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Certificación",
        recognizedBy: { "@type": "Organization", name: cert },
      })),
    ],
    worksFor: { "@id": IDS.clinic },
  }));

  return [
    {
      "@type": "MedicalClinic",
      "@id": IDS.clinic,
      name: clinic.name,
      description: clinic.legalDescription,
      url: baseUrl,
      image: `${baseUrl}/hero1.jpg`,
      medicalSpecialty: "Cardiology",
      knowsAbout: [...diseases.map((d) => d.name), ...services.map((s) => s.name)],
      telephone: clinic.phone,
      ...(clinic.email ? { email: clinic.email } : {}),
      address: {
        "@type": "PostalAddress",
        streetAddress: clinic.address,
        addressLocality: clinic.city,
        addressRegion: clinic.state,
        addressCountry: clinic.country,
      },
      ...(clinic.geo
        ? {
            geo: {
              "@type": "GeoCoordinates",
              latitude: clinic.geo.latitude,
              longitude: clinic.geo.longitude,
            },
          }
        : {}),
      ...(clinic.openingHours ? { openingHours: clinic.openingHours } : {}),
      hasMap: clinic.googleMapsUrl,
      isAcceptingNewPatients: clinic.acceptingNewPatients,
      ...(clinic.consultationPrice
        ? { priceRange: `$${clinic.consultationPrice.toLocaleString("es-MX")} MXN` }
        : {}),
      ...(clinic.paymentMethods ? { paymentAccepted: clinic.paymentMethods.join(", ") } : {}),
      employee: physicians,
      sameAs: clinic.sameAs || [],
    },
    ...physicians,
    {
      "@type": "WebSite",
      "@id": IDS.website,
      url: baseUrl,
      name: clinic.name,
      inLanguage: "es-MX",
      publisher: { "@id": IDS.clinic },
    },
  ];
}

export function generateHomeSchemas() {
  return { "@context": "https://schema.org", "@graph": baseGraph() };
}

export function generateDiseaseSchemas(disease: MedicalCondition) {
  const pageUrl = `${baseUrl}/enfermedades/${disease.slug}`;

  const condition = {
    "@type": "MedicalCondition",
    "@id": IDS.condition(disease.slug),
    name: disease.name,
    alternateName: [disease.technicalName, ...(disease.colloquialNames ?? [])].filter(Boolean),
    description: disease.description,
    signOrSymptom: [
      ...disease.symptoms.map((s) => ({ "@type": "MedicalSignOrSymptom", name: s })),
      ...refSymptoms(disease.relatedSymptoms),
    ],
    riskFactor: disease.riskFactors.map((r) => ({ "@type": "MedicalRiskFactor", name: r })),
    possibleTreatment: [
      ...disease.treatments.map((t) => ({
        "@type": "MedicalTherapy",
        name: t,
        performer: { "@id": IDS.clinic },
      })),
      ...refProcedures(disease.relatedServices),
    ],
    sameAs: disease.sameAs,
  };

  const webPage = {
    "@type": "MedicalWebPage",
    "@id": pageUrl,
    url: pageUrl,
    name: disease.seo.title,
    inLanguage: "es-MX",
    isPartOf: { "@id": IDS.website },
    about: { "@id": IDS.condition(disease.slug) },
    ...(disease.lastReviewed ? { lastReviewed: disease.lastReviewed } : {}),
    reviewedBy: { "@id": IDS.clinic },
  };

  const faqPage = {
    "@type": "FAQPage",
    mainEntity: disease.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return { "@context": "https://schema.org", "@graph": [condition, webPage, faqPage, ...baseGraph()] };
}

export function generateServiceSchemas(service: MedicalService) {
  const pageUrl = `${baseUrl}/servicios/${service.slug}`;

  const procedure = {
    "@type": "MedicalProcedure",
    "@id": IDS.procedure(service.slug),
    name: service.name,
    description: service.longDescription,
    procedureType: service.type === "ambulatorio" ? "NoninvasiveProcedure" : "SurgicalProcedure",
    howPerformed: service.description,
    preparation: service.anesthesiaType ? `Tipo de anestesia: ${service.anesthesiaType}` : undefined,
    performer: { "@id": IDS.clinic },
  };

  const webPage = {
    "@type": "MedicalWebPage",
    "@id": pageUrl,
    url: pageUrl,
    name: service.seo.title,
    inLanguage: "es-MX",
    isPartOf: { "@id": IDS.website },
    about: { "@id": IDS.procedure(service.slug) },
    ...(service.lastReviewed ? { lastReviewed: service.lastReviewed } : {}),
    reviewedBy: { "@id": IDS.clinic },
  };

  const schemas: Record<string, unknown>[] = [procedure, webPage];

  if (service.video) {
    schemas.push({
      "@type": "VideoObject",
      name: service.video.title,
      description: service.video.description,
      contentUrl: service.video.url,
      thumbnailUrl: service.video.thumbnailUrl,
      duration: service.video.duration,
      uploadDate: service.video.uploadDate,
    });
  }

  return { "@context": "https://schema.org", "@graph": [...schemas, ...baseGraph()] };
}

export function generateSymptomSchemas(symptom: Symptom) {
  const pageUrl = `${baseUrl}/sintomas/${symptom.slug}`;

  const signOrSymptom = {
    "@type": "MedicalSignOrSymptom",
    "@id": IDS.symptom(symptom.slug),
    name: symptom.name,
    alternateName: symptom.colloquialNames ?? [],
    description: symptom.description,
    possibleCause: refConditions(symptom.relatedConditions),
  };

  const webPage = {
    "@type": "MedicalWebPage",
    "@id": pageUrl,
    url: pageUrl,
    name: symptom.seo.title,
    inLanguage: "es-MX",
    isPartOf: { "@id": IDS.website },
    about: { "@id": IDS.symptom(symptom.slug) },
    ...(symptom.lastReviewed ? { lastReviewed: symptom.lastReviewed } : {}),
    reviewedBy: { "@id": IDS.clinic },
  };

  const faqPage = symptom.faqs?.length
    ? {
        "@type": "FAQPage",
        mainEntity: symptom.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }
    : null;

  return {
    "@context": "https://schema.org",
    "@graph": [signOrSymptom, webPage, ...(faqPage ? [faqPage] : []), ...baseGraph()],
  };
}

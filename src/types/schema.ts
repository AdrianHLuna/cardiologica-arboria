import { z } from "zod";

// ─── Constantes de validación ── v3 ────────────────────────────
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/; // minúsculas con guiones, sin acentos
const E164 = /^\+[1-9]\d{6,14}$/; // formato internacional sin espacios: +529611234567
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/; // 2026-08-04

// ─── Sub-schemas ──────────────────────────────────────────────
const SEOSchema = z.object({
  title: z.string().max(60),
  description: z.string().max(160),
  keywords: z.array(z.string()).min(3),
  ogImage: z.string().optional(),
});

const FAQItemSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

const VideoSchema = z.object({
  title: z.string(),
  description: z.string(),
  url: z.string().url(),
  thumbnailUrl: z.string().url(),
  duration: z.string().optional(),
  uploadDate: z.string(),
});

// ─── Team Member (médico del equipo) ───────────────────────────
// Caso especial del proyecto: clínica con varios doctores, no un doctor
// individual. El catálogo clínico (enfermedades/servicios/síntomas) es
// compartido por toda la clínica, nunca atribuido a un médico específico
// (decisión confirmada explícitamente por el usuario) — por eso este schema
// solo describe identidad/credenciales, no vínculos a entidades clínicas.
export const TeamMemberSchema = z.object({
  id: z.string(),
  name: z.string(),
  title: z.string().default("Dr."),
  specialty: z.string(),
  // Redactada solo con hechos reales (especialidad, instituciones, ciudad,
  // afiliación a la clínica) — nunca años/pacientes/procedimientos
  // inventados, esos quedaron vacíos a propósito en el intake.
  bio: z.string().min(20),
  credentialsProfessional: z.string().min(5),
  credentialsProfessionalInstitution: z.string(),
  credentialsSpecialty: z.string().optional(),
  credentialsSpecialtyInstitution: z.string().optional(),
  certifications: z.array(z.string()).optional(),
  // Prohibido generar con IA un rostro "de" un médico real con nombre real
  // (AGENTS.md §5) — se deja sin foto hasta contar con una real.
  photo: z.string().optional(),
});

// ─── Clinic Profile (perfil de la clínica, no de un doctor) ────
export const ClinicProfileSchema = z.object({
  name: z.string(),
  legalDescription: z.string().min(50),
  cofepris: z.string().optional(),
  phone: z.string().regex(E164, "Formato E.164 sin espacios, ej: +529611234567"),
  whatsapp: z.string().regex(E164, "Formato E.164 sin espacios"),
  // La clínica dio 2 números reales (ambos llamada y WhatsApp) — el segundo
  // se muestra junto al principal en vez de descartarse.
  secondaryPhone: z.string().regex(E164, "Formato E.164 sin espacios").optional(),
  emergencyPhone: z.string().regex(E164, "Formato E.164 sin espacios").optional(),
  email: z.string().email().optional(),
  address: z.string(),
  city: z.string(),
  state: z.string(),
  country: z.string(),
  googleMapsUrl: z.string().url(),
  geo: z.object({ latitude: z.number(), longitude: z.number() }).optional(),
  schedule: z.string(),
  openingHours: z.array(z.string()).optional(),
  acceptingNewPatients: z.boolean().default(true),
  // Precio/pago/seguros: sin dato real en el intake — se dejan opcionales y
  // la sección de la UI construye su propio contenido cualitativo cuando
  // faltan (AGENTS.md §1, "una sección sin dato real sigue existiendo").
  consultationPrice: z.number().positive().optional(),
  paymentMethods: z.array(z.string()).optional(),
  insurances: z.array(z.string()).optional(),
  stats: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
  testimonials: z.array(z.string()).optional(),
  sameAs: z.array(z.string().url()).optional(),
  ga4Id: z.string().optional(),
});

// ─── Medical Condition (Enfermedad) ───────────────────────────
export const MedicalConditionSchema = z.object({
  id: z.string(),
  slug: z.string().regex(SLUG, "Slug en minúsculas con guiones, sin acentos"),
  name: z.string(),
  technicalName: z.string().optional(),
  colloquialNames: z.array(z.string()).optional(),
  description: z.string().min(50),
  symptoms: z.array(z.string()),
  causes: z.array(z.string()),
  riskFactors: z.array(z.string()),
  mexicoStats: z.string().optional(),
  complications: z.array(z.string()),
  treatments: z.array(z.string()), // Sin nombres de medicamentos
  faqs: z.array(FAQItemSchema).min(3),
  sources: z.array(z.string()).optional(),
  relatedServices: z.array(z.string()).optional(),
  relatedSymptoms: z.array(z.string()).optional(),
  lastReviewed: z.string().regex(ISO_DATE).optional(),
  image: z.string(),
  sameAs: z.string().url().optional(),
  seo: SEOSchema,
});

// ─── Medical Service (Servicio/Estudio/Procedimiento) ─────────
export const MedicalServiceSchema = z.object({
  id: z.string(),
  slug: z.string().regex(SLUG),
  name: z.string(),
  description: z.string(),
  longDescription: z.string(),
  type: z.enum(["ambulatorio", "hospitalario", "consultorio"]),
  anesthesiaType: z.string().optional(),
  duration: z.string().optional(),
  recoveryTime: z.string().optional(),
  isPainful: z.boolean(),
  benefits: z.array(z.string()),
  postOpRecommendations: z.array(z.string()),
  priceRange: z.string().optional(),
  technicalSpecs: z.record(z.string(), z.string()).optional(),
  faqs: z.array(FAQItemSchema).min(2).optional(),
  relatedConditions: z.array(z.string()).optional(),
  lastReviewed: z.string().regex(ISO_DATE).optional(),
  video: VideoSchema.optional(),
  image: z.string(),
  seo: SEOSchema,
});

// ─── Symptom (Síntoma) ─────────────────────────────────────────
export const SymptomSchema = z.object({
  id: z.string(),
  slug: z.string().regex(SLUG),
  name: z.string(),
  colloquialNames: z.array(z.string()).optional(),
  description: z.string(),
  causes: z.array(z.string()),
  alarmSigns: z.array(z.string()).min(1),
  whyConsult: z.string(),
  faqs: z.array(FAQItemSchema).min(2).optional(),
  relatedConditions: z.array(z.string()),
  lastReviewed: z.string().regex(ISO_DATE).optional(),
  image: z.string(),
  seo: SEOSchema,
});

// ─── Tipos inferidos ───────────────────────────────────────────
export type TeamMember = z.infer<typeof TeamMemberSchema>;
export type ClinicProfile = z.infer<typeof ClinicProfileSchema>;
export type MedicalCondition = z.infer<typeof MedicalConditionSchema>;
export type MedicalService = z.infer<typeof MedicalServiceSchema>;
export type Symptom = z.infer<typeof SymptomSchema>;
export type FAQItem = z.infer<typeof FAQItemSchema>;

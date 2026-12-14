import type { TeamMember } from "@/types/schema";

// Equipo médico real de Cardiológica Arboria. El catálogo clínico
// (enfermedades/servicios/síntomas) es compartido por los 3, nunca
// atribuido a uno en particular (decisión confirmada por el usuario).
//
// `bio` redactada únicamente con hechos reales del intake (especialidad
// exacta, instituciones de cédula, ciudad, afiliación a la clínica) más
// conocimiento clínico general real sobre lo que cubre cada especialidad
// — nunca años de experiencia, número de pacientes/procedimientos o
// subespecialidades que no fueron proporcionados (quedaron vacíos a
// propósito en el intake, AGENTS.md §5 / registro-disenos.md).
export const team: TeamMember[] = [
  {
    id: "tm-jesus-blanco-figueroa",
    name: "Jesús Blanco Figueroa",
    title: "Dr.",
    specialty: "Ecocardiografía",
    bio: "El Dr. Jesús Blanco Figueroa es cardiólogo especializado en Ecocardiografía, con formación profesional y de especialidad en la Universidad Autónoma de Chiapas (UNACH). Su área se enfoca en el diagnóstico por imagen no invasivo del corazón mediante ultrasonido cardiaco, evaluando la estructura, el movimiento y la función de las cavidades y válvulas cardiacas para apoyar el diagnóstico y seguimiento de distintas enfermedades cardiovasculares. Forma parte del equipo de Cardiológica Arboria en Tuxtla Gutiérrez, Chiapas.",
    credentialsProfessional: "6762299",
    credentialsProfessionalInstitution: "UNACH",
    credentialsSpecialty: "9648594",
    credentialsSpecialtyInstitution: "UNACH",
    certifications: [
      "Consejo Mexicano de Cardiología",
      "Consejo Mexicano de Ecocardiografía",
    ],
    photo: "/aboutme_jesus_antonio.jpg",
  },
  {
    id: "tm-juan-jose-cruz-cruz",
    name: "Juan José Cruz Cruz",
    title: "Dr.",
    specialty: "Cardiología Intervencionista",
    bio: "El Dr. Juan José Cruz Cruz es cardiólogo especializado en Cardiología Intervencionista, con formación profesional en la Universidad Autónoma de Chiapas (UNACH) y de especialidad en la Universidad Nacional Autónoma de México (UNAM). Su área se enfoca en el diagnóstico y tratamiento de enfermedades cardiovasculares mediante procedimientos guiados por catéter, como el cateterismo cardiaco y la angioplastia coronaria, como alternativa a la cirugía abierta en distintos padecimientos del corazón. Forma parte del equipo de Cardiológica Arboria en Tuxtla Gutiérrez, Chiapas.",
    credentialsProfessional: "5047597",
    credentialsProfessionalInstitution: "UNACH",
    credentialsSpecialty: "9640521",
    credentialsSpecialtyInstitution: "UNAM",
    certifications: [
      "Consejo Mexicano de Cardiología",
      "Consejo Mexicano de Cardiología Intervencionista",
    ],
    photo: "/aboutme_juan_jose.jpg",
  },
  {
    id: "tm-juan-carlos-esquina-vera",
    name: "Juan Carlos Esquina Vera",
    title: "Dr.",
    specialty: "Cardiología Clínica, Hemodinamia e Intervencionismo Coronario",
    bio: "El Dr. Juan Carlos Esquina Vera es cardiólogo especializado en Cardiología Clínica, Hemodinamia e Intervencionismo Coronario, con formación profesional en la Universidad Autónoma de Guadalajara (UADG) y de especialidad en la Universidad Nacional Autónoma de México (UNAM). Combina la valoración clínica integral del paciente cardiópata con el estudio hemodinámico y los procedimientos de intervencionismo coronario guiados por catéter, articulando el diagnóstico inicial con el tratamiento invasivo cuando es necesario. Forma parte del equipo de Cardiológica Arboria en Tuxtla Gutiérrez, Chiapas.",
    credentialsProfessional: "5047597",
    credentialsProfessionalInstitution: "UADG",
    credentialsSpecialty: "6249639",
    credentialsSpecialtyInstitution: "UNAM",
    certifications: [
      "Consejo Mexicano de Cardiología",
      "Consejo Mexicano de Cardiología Intervencionista",
    ],
    photo: "/aboutme_juan_carlos.jpg",
  },
];

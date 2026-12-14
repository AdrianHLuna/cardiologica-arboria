import type { ClinicProfile } from "@/types/schema";

export const clinic: ClinicProfile = {
  name: "Cardiológica Arboria",
  legalDescription:
    "Cardiológica Arboria es un consultorio de cardiología en Tuxtla Gutiérrez, Chiapas, que reúne a tres médicos cardiólogos bajo un mismo techo: ecocardiografía, cardiología intervencionista, y cardiología clínica con hemodinamia e intervencionismo coronario. El equipo atiende de forma conjunta enfermedades cardiovasculares, estudios de imagen y procedimientos de diagnóstico y tratamiento del corazón, ofreciendo al paciente continuidad de atención sin necesidad de cambiar de consultorio entre valoración, estudio y procedimiento.",
  cofepris: undefined,
  phone: "+529616026988",
  whatsapp: "+529616026988",
  secondaryPhone: "+529611214189",
  email: undefined,
  address: "16 Poniente Norte #235, local 1, Fraccionamiento Las Arboledas, C.P. 29030",
  city: "Tuxtla Gutiérrez",
  state: "Chiapas",
  country: "México",
  googleMapsUrl:
    "https://www.google.com/maps?q=16+Poniente+Norte+235+Fraccionamiento+Las+Arboledas+Tuxtla+Gutierrez+Chiapas",
  schedule: "Lunes a viernes de 9:00 a 14:00 y de 17:00 a 20:00, sábados de 9:00 a 14:00",
  openingHours: ["Mo-Fr 09:00-14:00", "Mo-Fr 17:00-20:00", "Sa 09:00-14:00"],
  acceptingNewPatients: true,
  consultationPrice: 1500,
  paymentMethods: ["Efectivo", "Tarjeta", "Transferencia"],
  insurances: undefined,
  stats: [
    { value: "+10 años", label: "De experiencia de nuestros cardiólogos" },
    { value: "+10,000", label: "Pacientes atendidos" },
    { value: "3", label: "Cardiólogos certificados bajo un mismo techo" },
  ],
  testimonials: undefined,
  sameAs: [],
  ga4Id: undefined,
};

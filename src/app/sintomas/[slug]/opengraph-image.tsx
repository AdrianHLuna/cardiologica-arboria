import { ImageResponse } from "next/og";
import { symptoms, clinic } from "@/data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Síntomas cardiovasculares evaluados en Cardiológica Arboria";

export function generateStaticParams() {
  return symptoms.map((s) => ({ slug: s.slug }));
}

export default async function OpengraphImage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const symptom = symptoms.find((s) => s.slug === slug);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #151651 0%, #080919 100%)",
          color: "#f5f6fb",
        }}
      >
        <div style={{ fontSize: 58, fontWeight: 700, lineHeight: 1.1 }}>{symptom?.name}</div>
        <div style={{ display: "flex", fontSize: 30, marginTop: 28, opacity: 0.92, color: "#fe0202" }}>
          {`${clinic.name} · Cardiología · ${clinic.city}`}
        </div>
      </div>
    ),
    size
  );
}

import type { Metadata } from "next";
import { clinic } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import MapFacade from "@/components/MapFacade";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Agenda tu cita con ${clinic.name} en ${clinic.city}. Dirección, horario y mapa.`,
  alternates: { canonical: "/contacto" },
};

export default function ContactoPage() {
  return (
    <main>
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Contacto" }]} />

      <MapFacade address={clinic.address} />

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:grid-cols-3">
        <div>
          <h2 className="font-semibold">Dirección</h2>
          <p className="mt-1 text-sm text-muted-foreground">{clinic.address}</p>
        </div>
        <div>
          <h2 className="font-semibold">Horario</h2>
          <p className="mt-1 text-sm text-muted-foreground">{clinic.schedule}</p>
        </div>
        <div>
          <h2 className="font-semibold">Contacto Directo</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Tel: {clinic.phone}
            {clinic.secondaryPhone ? ` / ${clinic.secondaryPhone}` : ""}
          </p>
        </div>
      </div>
    </main>
  );
}

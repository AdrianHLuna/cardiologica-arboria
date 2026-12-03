interface MapFacadeProps {
  address: string;
}

/**
 * Mapa real e interactivo desde la primera carga (AGENTS.md §7 — nunca
 * `loading="lazy"`, nunca tarjeta flotante superpuesta al pin). Tratamiento
 * propio: a sangre completa SIN ningún borde redondeado (ni totalmente
 * redondeado como los sitios genéricos, ni solo-arriba como Miguel, ni
 * `.map-card` flotante como Miroslava, ni contenido junto a info como
 * Jaime/Ana Laura/Erwin) — primer caso de esquinas 100% rectas del
 * registro. La info de contacto va en una franja de 3 tercios debajo,
 * nunca superpuesta, continuando el motivo de tercios de StickyBottomNav.
 */
export default function MapFacade({ address }: MapFacadeProps) {
  const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

  return (
    <div className="h-[55vh] w-full bg-muted">
      <iframe
        src={mapsEmbedUrl}
        className="h-full w-full border-0"
        referrerPolicy="no-referrer-when-downgrade"
        title="Ubicación de Cardiológica Arboria"
      />
    </div>
  );
}

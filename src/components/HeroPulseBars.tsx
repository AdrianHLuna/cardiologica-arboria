interface HeroPulseBarsProps {
  className?: string;
  tone?: "light" | "dark";
}

/**
 * Motivo visual propio del sitio: 3 grupos de barras tipo ecualizador, uno
 * por cada uno de los 3 médicos del equipo, cada grupo con su propia
 * duración/retraso de animación (`.pulse-bar`, globals.css) para que nunca
 * se muevan en sincronía — referencia directa y continua al número de
 * doctores de la clínica. Se usa en el Hero y se repite a baja opacidad en
 * el CTA final (misma identidad del sitio, nunca 2 blobs genéricos).
 */
export default function HeroPulseBars({ className = "", tone = "light" }: HeroPulseBarsProps) {
  const barColor = tone === "light" ? "bg-primary" : "bg-primary/70";
  const groups = [
    { bars: [0.5, 0.9, 0.35, 1, 0.6], duration: "1.5s", delay: "0s" },
    { bars: [0.7, 0.4, 1, 0.5, 0.8], duration: "1.9s", delay: "0.3s" },
    { bars: [0.4, 1, 0.55, 0.85, 0.3], duration: "1.3s", delay: "0.15s" },
  ];

  return (
    <div className={`flex items-end gap-8 ${className}`} aria-hidden="true">
      {groups.map((group, gi) => (
        <div key={gi} className="flex items-end gap-1.5">
          {group.bars.map((h, bi) => (
            <span
              key={bi}
              className={`pulse-bar w-2 rounded-full ${barColor}`}
              style={{
                height: `${h * 64}px`,
                animationDuration: group.duration,
                animationDelay: `calc(${group.delay} + ${bi * 90}ms)`,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

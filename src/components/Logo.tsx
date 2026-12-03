import Image from "next/image";

interface LogoProps {
  className?: string;
  tone?: "light" | "dark";
  /** "mark" = solo el ícono de corazón (espacios compactos); "full" = ícono + wordmark completo. */
  variant?: "mark" | "full";
}

/**
 * Logo real de Cardiológica Arboria (reemplaza el wordmark tipográfico que
 * se usó mientras no había material de marca — el usuario entregó los
 * archivos reales 2026-12-02). `logo-mark.png` es solo el corazón
 * rojo/azul marino; `logo-full.png` incluye el wordmark "CARDIOLÓGICA
 * ARBORIA" ya integrado al arte, así que nunca se re-tipografía aparte.
 */
export default function Logo({ className = "", tone = "light", variant = "full" }: LogoProps) {
  const src = variant === "mark" ? "/brand/logo-mark.png" : "/brand/logo-full.png";
  const isDarkBg = tone === "dark";

  return (
    <span
      className={`inline-flex items-center ${isDarkBg ? "rounded-xl bg-white/95 px-3 py-2" : ""} ${className}`}
    >
      <Image
        src={src}
        alt="Cardiológica Arboria"
        width={variant === "mark" ? 64 : 420}
        height={variant === "mark" ? 64 : 188}
        className={variant === "mark" ? "h-10 w-auto sm:h-12" : "h-14 w-auto sm:h-16"}
        priority
      />
    </span>
  );
}

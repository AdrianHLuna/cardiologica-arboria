"use client";

import Image from "next/image";
import { useState } from "react";
import { HeartPulse } from "lucide-react";

interface CardImageHeaderProps {
  src?: string;
  alt: string;
  aspect?: "video" | "16/10" | "4/3";
  badge?: number;
}

const aspectClass: Record<NonNullable<CardImageHeaderProps["aspect"]>, string> = {
  video: "aspect-video",
  "16/10": "aspect-[16/10]",
  "4/3": "aspect-[4/3]",
};

/**
 * Contenedor de imagen de las tarjetas de catálogo — mecanismo propio
 * "latido": al pasar el cursor (o enfocar), un anillo coral se expande una
 * sola vez desde el centro como un latido (`.heartbeat-ring`, definido en
 * globals.css), en vez de zoom/grayscale/invertir/petal-fill ya usados en
 * el registro del proyecto.
 */
export default function CardImageHeader({ src, alt, aspect = "video", badge }: CardImageHeaderProps) {
  const [failed, setFailed] = useState(!src);

  return (
    <div className="group relative">
      {typeof badge === "number" && (
        <span
          className="absolute left-3 top-3 z-10 flex h-8 min-w-8 items-center justify-center rounded-full bg-ink/90 px-2 text-xs font-bold text-ink-foreground shadow-sm ring-1 ring-primary/40 backdrop-blur"
          aria-hidden="true"
        >
          {String(badge).padStart(2, "0")}
        </span>
      )}
      <span
        className="heartbeat-ring pointer-events-none absolute inset-0 z-[5] rounded-[inherit] border-2 border-primary opacity-0"
        aria-hidden="true"
      />
      {failed ? (
        <div
          className={`${aspectClass[aspect]} flex items-center justify-center rounded-t-2xl bg-gradient-to-br from-primary/15 to-ink/10`}
          role="img"
          aria-label={alt}
        >
          <HeartPulse className="h-10 w-10 text-primary/60" aria-hidden="true" />
        </div>
      ) : (
        <div className={`${aspectClass[aspect]} relative overflow-hidden rounded-t-2xl bg-muted`}>
          <Image
            src={src as string}
            alt={alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
            onError={() => setFailed(true)}
          />
        </div>
      )}
    </div>
  );
}

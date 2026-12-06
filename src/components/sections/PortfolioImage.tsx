"use client";

import Image from "next/image";
import { useState } from "react";

type PortfolioImageProps = {
  src: string;
  alt: string;
};

export default function PortfolioImage({ src, alt }: PortfolioImageProps) {
  const [unavailable, setUnavailable] = useState(false);

  if (unavailable) {
    return (
      <div
        role="img"
        aria-label={`${alt} (image unavailable)`}
        className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#EAE7E1] to-[#D9D4CB]"
      >
        <span className="border border-[#141517]/15 px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-[#141517]/55">
          Image unavailable
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      loading="lazy"
      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      onError={() => setUnavailable(true)}
    />
  );
}

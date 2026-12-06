"use client";

import Image from "next/image";
import { useState } from "react";

type AboutStudioPhotoProps = {
  src: string;
  alt: string;
};

export default function AboutStudioPhoto({
  src,
  alt,
}: AboutStudioPhotoProps) {
  const [unavailable, setUnavailable] = useState(false);

  if (unavailable) {
    return (
      <div
        role="img"
        aria-label={`${alt} (image unavailable)`}
        className="absolute inset-0 flex items-center justify-center bg-[#E1DCD3]"
      >
        <span className="text-[10px] uppercase tracking-[0.16em] text-[#16181A]/60">
          Studio photograph unavailable
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(min-width: 1024px) 50vw, 100vw"
      loading="lazy"
      className="object-cover"
      onError={() => setUnavailable(true)}
    />
  );
}

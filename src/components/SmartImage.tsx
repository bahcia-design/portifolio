"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/** next/image (tamanho certo para cada tela, em WebP) com esqueleto pulsando até a imagem chegar. */
export default function SmartImage({ className = "", onLoad, alt, ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <Image
      {...props}
      alt={alt}
      data-loaded={loaded}
      className={`skeleton ${className}`}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
    />
  );
}

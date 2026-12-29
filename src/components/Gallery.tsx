"use client";

import { useRef, useState } from "react";
import SmartImage from "@/components/SmartImage";
import type { Piece } from "@/data/graphic";

const CONTROL =
  "absolute inline-flex size-12 items-center justify-center rounded-full border border-white/25 bg-black/60 text-xl text-white hover:bg-black";

/** Grade de peças. O clique amplia na própria página, com setas (e ← → Esc no teclado). */
export default function Gallery({
  pieces,
  screens = [],
  className,
}: {
  pieces: Piece[];
  screens?: Piece[];
  className: string;
}) {
  const dialog = useRef<HTMLDialogElement | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const all = [...pieces, ...screens]; // as setas passam por tudo
  const current = index === null ? null : all[index];
  const many = all.length > 1;

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = (dir: 1 | -1) =>
    setIndex((i) => (i === null ? i : (i + dir + all.length) % all.length));
  const close = () => dialog.current?.close();

  return (
    <>
      <ul className={className}>
        {all.map((p, i) => {
          const phone = i >= pieces.length;
          return (
            // Com telas de celular na grade, cada peça grande ocupa o lugar de duas telas.
            <li key={p.src} className={screens.length && !phone ? "col-span-2" : undefined}>
              <button type="button" onClick={() => open(i)} aria-label={`Ampliar: ${p.alt}`} className="block w-full cursor-zoom-in">
                <SmartImage
                  src={p.src}
                  alt={p.alt}
                  width={p.w}
                  height={p.h}
                  sizes={phone ? "(min-width: 768px) 260px, 50vw" : "(min-width: 768px) 560px, 100vw"}
                  className={
                    phone
                      ? "aspect-[438/950] h-auto w-full rounded-2xl object-cover object-top"
                      : "h-auto w-full rounded-lg"
                  }
                />
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Imagem ampliada"
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-black/90"
      >
        {current && (
          // Clicar no fundo fecha.
          <div
            className="flex size-full items-center justify-center p-4 md:p-20"
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <SmartImage
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.w}
              height={current.h}
              sizes="100vw"
              loading="eager"
              className="h-auto max-h-full w-auto rounded-lg"
              style={{ maxWidth: `min(100%, ${current.w}px)` }}
            />
            <button type="button" onClick={close} aria-label="Fechar" className={`${CONTROL} right-4 top-4`}>
              ✕
            </button>
            {many && (
              <>
                <button type="button" onClick={() => step(-1)} aria-label="Imagem anterior" className={`${CONTROL} left-3 top-1/2 -translate-y-1/2`}>
                  ←
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Próxima imagem" className={`${CONTROL} right-3 top-1/2 -translate-y-1/2`}>
                  →
                </button>
                <p aria-live="polite" className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/80">
                  {index! + 1} / {all.length}
                </p>
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}

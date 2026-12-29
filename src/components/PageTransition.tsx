import { ViewTransition } from "react";

/** Troca de página no mesmo movimento da cortina da home: "sobe" ao entrar, "desce" ao voltar.
 *  A animação em si está no globals.css. Vai em cada page.tsx (no layout não dispara). */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition
      enter={{ sobe: "sobe-entra", desce: "desce-entra", default: "none" }}
      exit={{ sobe: "sobe-sai", desce: "desce-sai", default: "none" }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}

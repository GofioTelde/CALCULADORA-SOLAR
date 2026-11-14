"use client";

import { useVisitCounter } from "@/hooks/useVisitCounter";

/** Cifra discreta con el número de visitas, sin etiqueta (ver services/visitCounterService). */
export function VisitCounter() {
  const { visitCount } = useVisitCounter();

  // Siempre se pinta el hueco, para que los botones de la derecha no cambien de sitio
  return (
    <span
      className="text-xs tabular-nums tracking-wide text-gray-500 dark:text-gray-400 select-none"
      aria-hidden="true"
    >
      {visitCount !== null ? String(visitCount).padStart(6, "0") : ""}
    </span>
  );
}

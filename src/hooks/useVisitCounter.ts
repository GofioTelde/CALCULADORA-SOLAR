"use client";

import { useState, useEffect } from "react";
import { contarVisitaUnaVez } from "@/services/visitCounterService";

/** Cuenta la visita al cargar la página y devuelve el total (null mientras carga o sin conexión). */
export function useVisitCounter() {
  const [visitCount, setVisitCount] = useState<number | null>(null);

  useEffect(() => {
    contarVisitaUnaVez().then((n) => {
      if (n !== null) setVisitCount(n);
    });
  }, []);

  return { visitCount };
}

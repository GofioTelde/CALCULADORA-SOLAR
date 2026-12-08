"use client";

import { useSyncExternalStore } from "react";

// Primer año fijo; el segundo, el año en curso: «© JR 2026» y, desde 2027, «© JR 2026-2027».
const AÑO_INICIO = 2026;
const sinCambios = () => () => {};
const añoActual = () => new Date().getFullYear();
// En el HTML generado va el año de la compilación; al cargar, el navegador pone el año en curso.
const añoCompilacion = () => Number(process.env.ANO_COMPILACION) || añoActual();

export function Copyright() {
  const año = useSyncExternalStore(sinCambios, añoActual, añoCompilacion);
  const años = año > AÑO_INICIO ? `${AÑO_INICIO}-${año}` : `${AÑO_INICIO}`;
  return <>&copy; JR {años}. Todos los derechos reservados.</>;
}

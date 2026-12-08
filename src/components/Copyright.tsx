"use client";

import { useSyncExternalStore } from "react";

import pkg from "../../package.json";

// Pie con el mismo formato que las demás webs de JR: «© 2026 JR · JR's SolarCalc v1.0.2».
// Primer año fijo; el segundo, el año en curso (desde 2027, «© 2026-2027 JR · …»).
const AÑO_INICIO = 2026;
const sinCambios = () => () => {};
const añoActual = () => new Date().getFullYear();
// En el HTML generado va el año de la compilación; al cargar, el navegador pone el año en curso.
const añoCompilacion = () => Number(process.env.ANO_COMPILACION) || añoActual();

export function Copyright() {
  const año = useSyncExternalStore(sinCambios, añoActual, añoCompilacion);
  const años = año > AÑO_INICIO ? `${AÑO_INICIO}-${año}` : `${AÑO_INICIO}`;
  return <>&copy; {años} JR · JR&apos;s SolarCalc v{pkg.version}</>;
}

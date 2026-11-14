/**
 * Contador de visitas de la web (cifra discreta arriba a la izquierda).
 *
 * Se guarda en Supabase (proyecto «multiple contador de visitas», tabla visit_counter,
 * columna count_esolar), la misma que lee el panel «Web Visitas».
 * Suma 1 cada vez que se entra en la página; al recargarla (F5) solo se lee.
 * Va con su propia dirección y clave pública para no depender de las variables de entorno.
 */
const CONTADOR = {
  url: "https://aeqdrkhvgfxavawvqjqj.supabase.co/rest/v1/visit_counter",
  clave:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFlcWRya2h2Z2Z4YXZhd3ZxanFqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2ODcwMzIsImV4cCI6MjA3OTI2MzAzMn0.-Vp3zM-YIQ62VTaLY2XwgQzdCQ_Verv5fWGrtzH2zJA",
  columna: "count_esolar",
};

/** true si la página se ha cargado pulsando «recargar» (F5), y no al entrar en ella. */
function esRecarga(): boolean {
  try {
    const nav = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    return nav ? nav.type === "reload" : false;
  } catch {
    return false;
  }
}

async function contarVisita(): Promise<number | null> {
  const cab = {
    apikey: CONTADOR.clave,
    Authorization: "Bearer " + CONTADOR.clave,
  };
  const r = await fetch(
    `${CONTADOR.url}?select=id,${CONTADOR.columna}&limit=1`,
    { headers: cab, cache: "no-store" }
  );
  if (!r.ok) return null;
  const fila = (await r.json())[0] as Record<string, number> | undefined;
  if (!fila) return null;
  const n = Number(fila[CONTADOR.columna]) || 0;
  if (esRecarga()) return n;

  const r2 = await fetch(`${CONTADOR.url}?id=eq.${fila.id}`, {
    method: "PATCH",
    headers: {
      ...cab,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: JSON.stringify({
      [CONTADOR.columna]: n + 1,
      updated_at: new Date().toISOString(),
    }),
  });
  if (!r2.ok) return n;
  const hecho = (await r2.json())[0] as Record<string, number> | undefined;
  return hecho ? Number(hecho[CONTADOR.columna]) || n + 1 : n + 1;
}

// Una sola vez por carga de página (React puede montar el componente dos veces)
let yaContado: Promise<number | null> | null = null;

/** Cuenta la visita (si no es una recarga) y devuelve el total, o null si no hay conexión. */
export function contarVisitaUnaVez(): Promise<number | null> {
  if (!yaContado) yaContado = contarVisita().catch(() => null);
  return yaContado;
}

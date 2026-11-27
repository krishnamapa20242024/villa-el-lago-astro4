import { FOTO_PARTIDO } from "./site";

export type Veredicto = "Victoria" | "Empate" | "Derrota";

export interface Resultado {
  id: string;
  fecha: string; // texto tal como se muestra
  orden: number; // mayor = más reciente
  golesVilla: number;
  golesRival: number;
  rival?: string;
  /** true si Villa El Lago figura primero en el marcador; false si figura segundo. */
  villaPrimero?: boolean;
  contexto?: string;
  foto?: string;
  fotoAlt?: string;
}

export const resultados: Resultado[] = [
  {
    id: "inter-rilan-6-2",
    fecha: "Sábado 21 de noviembre",
    orden: 6,
    rival: "Inter de Rilán",
    villaPrimero: false, // Inter de Rilán 2 - 6 Villa El Lago
    golesRival: 2,
    golesVilla: 6,
    contexto: "Primera Fecha Provincial · 100 años de Comunidad y Deporte · Cancha Regional de Lelbún",
    foto: FOTO_PARTIDO,
    fotoAlt: "Plantel de Villa El Lago con camiseta naranja antes del partido contra Inter de Rilán",
  },
  {
    id: "austral-1-1",
    fecha: "25 de octubre",
    orden: 5,
    rival: "Austral",
    golesVilla: 1,
    golesRival: 1,
    contexto: "Liga entre Esteros · Fecha 1",
  },
  { id: "r-4", fecha: "21 de septiembre", orden: 4, golesVilla: 3, golesRival: 0 },
  { id: "r-3", fecha: "14 de septiembre", orden: 3, golesVilla: 2, golesRival: 0 },
  { id: "r-2", fecha: "7 de septiembre", orden: 2, golesVilla: 5, golesRival: 0 },
  { id: "r-1", fecha: "31 de agosto", orden: 1, golesVilla: 4, golesRival: 0 },
].sort((a, b) => b.orden - a.orden);

export const veredicto = (r: Resultado): Veredicto =>
  r.golesVilla > r.golesRival ? "Victoria" : r.golesVilla < r.golesRival ? "Derrota" : "Empate";

/** "Inter de Rilán 2 - 6 Villa El Lago" o, sin rival cargado, "4-0". */
export const marcador = (r: Resultado): string => {
  if (!r.rival) return `${r.golesVilla}-${r.golesRival}`;
  return r.villaPrimero === false
    ? `${r.rival} ${r.golesRival} - ${r.golesVilla} Villa El Lago`
    : `Villa El Lago ${r.golesVilla} - ${r.golesRival} ${r.rival}`;
};

export const estadisticas = {
  victorias: resultados.filter((r) => veredicto(r) === "Victoria").length,
  empates: resultados.filter((r) => veredicto(r) === "Empate").length,
  derrotas: resultados.filter((r) => veredicto(r) === "Derrota").length,
  golesAFavor: resultados.reduce((s, r) => s + r.golesVilla, 0),
  golesEnContra: resultados.reduce((s, r) => s + r.golesRival, 0),
};

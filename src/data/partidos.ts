import { AFICHE_PROVINCIAL, img } from "./site";

export type EstadoPartido = "programado" | "jugado";

export interface Partido {
  id: string;
  competencia: string;
  fecha: string;
  hora?: string;
  local: string;
  visita: string;
  lugar?: string;
  entrada?: string;
  afiche?: string;
  afichaAlt?: string;
  estado: EstadoPartido;
}

// Del más reciente al más antiguo.
export const partidos: Partido[] = [
  {
    id: "provincial-fecha-1",
    competencia: "Primera Fecha Provincial · 100 años de Comunidad y Deporte",
    fecha: "Sábado 21 de noviembre",
    hora: "14:00",
    local: "Inter de Rilán",
    visita: "Villa El Lago",
    lugar: "Cancha Regional de Lelbún",
    afiche: AFICHE_PROVINCIAL,
    afichaAlt: "Afiche de la Primera Fecha Provincial en la Cancha Regional de Lelbún, sábado 21 de noviembre",
    estado: "jugado",
  },
  {
    id: "esteros-fecha-3",
    competencia: "Liga entre Esteros Queilen · Fecha 3",
    fecha: "Domingo 8 de noviembre",
    hora: "17:30",
    local: "Unión del Valle",
    visita: "Villa El Lago",
    lugar: "Cancha Arco Iris, sector Díaz Lira",
    entrada: "$1.000",
    afiche: img("programacion-fecha-3.jpg"),
    afichaAlt: "Programación de la fecha 3 de la Liga entre Esteros Queilen, domingo 8 de noviembre",
    estado: "jugado",
  },
  {
    id: "esteros-fecha-1",
    competencia: "Liga entre Esteros Queilen · Fecha 1",
    fecha: "Domingo 25 de octubre",
    local: "Villa El Lago",
    visita: "Austral",
    afiche: img("programacion-fecha-1.png"),
    afichaAlt: "Programación de la fecha 1 de la Liga entre Esteros Queilen, domingo 25 de octubre",
    estado: "jugado",
  },
];

/** Primer partido aún por jugar; null si no hay ninguno cargado. */
export const proximoPartido: Partido | null =
  partidos.find((p) => p.estado === "programado") ?? null;

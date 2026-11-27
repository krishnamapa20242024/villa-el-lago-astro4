import { img } from "./site";

export interface Logro { icono: string; titulo: string; texto: string; imagen?: string; imagenAlt?: string }

export const logros: Logro[] = [
  {
    icono: "🏆",
    titulo: "Campeón comunal",
    texto: "Villa El Lago se coronó campeón comunal en 2023.",
    imagen: img("campeon-comunal-2023.jpg"),
    imagenAlt: "Equipo celebrando el título de campeón comunal 2023",
  },
  {
    icono: "🏆",
    titulo: "Campeonato de invierno",
    texto: "También ganamos el campeonato de invierno del mismo año.",
    imagen: img("campeon-invierno-2023.jpg"),
    imagenAlt: "Equipo celebrando el campeonato de invierno 2023",
  },
  {
    icono: "🥈",
    titulo: "Dos veces subcampeón",
    texto: "El equipo terminó en segundo lugar en dos ocasiones, la más reciente este 2026.",
  },
];

export const listaLogros = [
  "Campeón comunal 2023",
  "Campeón del torneo de invierno 2023",
  "Subcampeón 2026 (segundo lugar)",
  "Segundo lugar en una ocasión anterior",
];

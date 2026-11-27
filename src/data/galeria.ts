import { img, FOTO_PARTIDO, AFICHE_PROVINCIAL } from "./site";

export interface FotoGaleria { src: string; alt: string; titulo: string }

export const galeria: FotoGaleria[] = [
  { src: FOTO_PARTIDO, alt: "Plantel de Villa El Lago antes del partido contra Inter de Rilán", titulo: "Villa El Lago 6-2 Inter de Rilán · Lelbún" },
  { src: AFICHE_PROVINCIAL, alt: "Afiche de la Primera Fecha Provincial", titulo: "Primera Fecha Provincial · 21 de noviembre" },
  { src: img("campeon-comunal-2023.jpg"), alt: "Campeón comunal 2023", titulo: "Campeón comunal 2023" },
  { src: img("campeon-invierno-2023.jpg"), alt: "Campeonato de invierno 2023", titulo: "Campeonato de invierno 2023" },
  { src: img("equipo-completo.jpg"), alt: "Equipo completo", titulo: "Equipo completo" },
  { src: img("presidente-trofeos.jpg"), alt: "Presidente y director técnico con los trofeos", titulo: "Presidente y director técnico con los trofeos" },
  { src: img("ayudante-diego-llancabure.jpg"), alt: "Ayudante técnico Diego Llancabure", titulo: "Ayudante técnico Diego Llancabure" },
  { src: img("partido-1.jpg"), alt: "Villa en acción", titulo: "Villa en acción" },
  { src: img("partido-2.jpg"), alt: "Villa jugando", titulo: "Villa jugando" },
  { src: img("escudo-club.png"), alt: "Escudo del club", titulo: "Escudo del club" },
];

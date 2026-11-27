import { FOTO_PARTIDO, AFICHE_PROVINCIAL } from "./site";

export interface Noticia {
  id: string;
  titulo: string;
  fecha: string;
  resumen: string;
  cuerpo: string[];
  imagen?: string;
  imagenAlt?: string;
  destacada?: boolean;
}

export const noticias: Noticia[] = [
  {
    id: "villa-el-lago-6-2-inter-de-rilan",
    titulo: "Villa El Lago goleó 6-2 a Inter de Rilán en Lelbún",
    fecha: "Sábado 21 de noviembre",
    resumen:
      "Triunfo por 6 a 2 en la Primera Fecha Provincial, por los 100 años de Comunidad y Deporte.",
    cuerpo: [
      "Villa El Lago se impuso por 6 a 2 a Inter de Rilán (Inter de Rilán 2 - 6 Villa El Lago) en la Cancha Regional de Lelbún, en el partido de las 14:00 hrs de la Primera Fecha Provincial.",
      "La jornada forma parte de la «Conmemoración 100 años de Comunidad y Deporte» y siguió con Regional de Lelbún frente a Deportivo Queilen, a las 16:00 hrs.",
      "El triunfo ya figura en la sección de resultados del calendario del club.",
    ],
    imagen: FOTO_PARTIDO,
    imagenAlt: "Plantel de Villa El Lago posando en la cancha antes del partido",
    destacada: true,
  },
  {
    id: "afiche-primera-fecha-provincial",
    titulo: "Así fue programada la Primera Fecha Provincial",
    fecha: "Sábado 21 de noviembre",
    resumen: "Dos partidos en la Cancha Regional de Lelbún: 14:00 y 16:00 hrs.",
    cuerpo: [
      "El afiche oficial anunció dos encuentros para el sábado 21 de noviembre: Inter de Rilán vs Villa El Lago a las 14:00 hrs, y Regional de Lelbún vs Deportivo Queilen a las 16:00 hrs.",
    ],
    imagen: AFICHE_PROVINCIAL,
    imagenAlt: "Afiche de la Primera Fecha Provincial",
  },
  {
    id: "empate-austral",
    titulo: "Empate 1-1 con Austral en la fecha 1 de la Liga entre Esteros",
    fecha: "25 de octubre",
    resumen: "Villa El Lago igualó 1 a 1 en el debut de la Liga entre Esteros Queilen.",
    cuerpo: [
      "El equipo debutó en la Liga entre Esteros con un empate 1-1 frente a Austral.",
    ],
  },
  {
    id: "union-del-valle-fecha-3",
    titulo: "Fecha 3: Unión del Valle vs Villa El Lago",
    fecha: "Domingo 8 de noviembre",
    resumen: "Cancha Arco Iris, sector Díaz Lira, 17:30 hrs. Entrada $1.000.",
    cuerpo: [
      "La fecha 3 de la Liga entre Esteros Queilen se programó para el domingo 8 de noviembre a las 17:30 hrs en la Cancha Arco Iris, sector Díaz Lira. La entrada costó $1.000.",
    ],
  },
];

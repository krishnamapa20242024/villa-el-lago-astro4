import { img } from "./site";

export interface Integrante { cargo: string; nombre: string; foto?: string; fotoAlt?: string }

export const cuerpoTecnico: Integrante[] = [
  { cargo: "Director técnico", nombre: "Claudio Paillán", foto: img("presidente-trofeos.jpg"), fotoAlt: "Claudio Paillán, director técnico y presidente, con los trofeos" },
  { cargo: "Ayudante técnico", nombre: "Diego Llancabure", foto: img("ayudante-diego-llancabure.jpg"), fotoAlt: "Ayudante técnico Diego Llancabure con los trofeos" },
  { cargo: "Presidente", nombre: "Claudio Paillán", foto: img("presidente-trofeos.jpg"), fotoAlt: "Claudio Paillán, presidente del club" },
];

export const patrocinadores = [
  {
    nombre: "Innovación Industrial",
    logo: img("innologo.jpg"),
    logoAlt: "Logo de Innovación Industrial Hnos. SpA",
    url: "https://www.facebook.com/innovacionindustrialhnos?locale=es_ES",
  },
];

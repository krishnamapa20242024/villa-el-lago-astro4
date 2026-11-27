import { img } from "./site";

export const CONTACTO = {
  presidente: "Claudio Paillán",
  telefono: "9-98813907",
  telefonoHref: "tel:+56998813907",
  instagram: { usuario: "@c.d_villaellago", url: "https://www.instagram.com/c.d_villaellago/" },
  facebook: { url: "https://www.facebook.com/villa.ellago.5?locale=es_ES" },
  facebookPresidente: {
    url: "https://www.facebook.com/claudiodanilo.paillanllancabure?locale=es_ES",
  },
};

export const REDES = [
  { nombre: "Instagram", detalle: CONTACTO.instagram.usuario, url: CONTACTO.instagram.url, icono: img("iconoinsta.png") },
  { nombre: "Facebook", detalle: "", url: CONTACTO.facebook.url, icono: img("iconoface.png") },
];

export const FAQ = [
  { pregunta: "¿Dónde juega el equipo de local?", respuesta: "En la cancha de Villa El Lago." },
  {
    pregunta: "¿Cómo hablo con el presidente?",
    respuesta: "Llama al 9-98813907 o escribe por Instagram o Facebook.",
  },
];

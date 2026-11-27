export const SITE = {
  nombre: "Club Deportivo Villa El Lago",
  corto: "Villa El Lago",
  lema: "Fútbol amateur con orgullo. Campeón comunal 2023.",
};

/** Prefija la ruta con BASE_URL (necesario si se publica en una subcarpeta). */
export const withBase = (path: string): string => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return base + (path.startsWith("/") ? path : `/${path}`);
};

// Imágenes existentes del sitio anterior. Para independizarte, descárgalas a
// public/img/ y cambia `img()` para que apunte a withBase(`/img/${nombre}`).
const SITIO_ANTERIOR =
  "https://krishnamapa20242024.github.io/Club-Deportivo-Villa-El-Lago-12/assets/img/";
export const img = (nombre: string): string => SITIO_ANTERIOR + nombre;

/** Imágenes nuevas, guardadas en public/img/. */
export const imgLocal = (nombre: string): string => withBase(`/img/${nombre}`);

export const FOTO_PARTIDO = imgLocal("inter-rilan-2-6-villa-el-lago.png");
export const AFICHE_PROVINCIAL = imgLocal("primera-fecha-provincial.png");

export interface NavItem { href: string; label: string }
export const NAV: NavItem[] = [
  { href: "/", label: "Inicio" },
  { href: "/equipo", label: "Equipo" },
  { href: "/calendario", label: "Calendario" },
  { href: "/noticias", label: "Noticias" },
  { href: "/galeria", label: "Galería" },
  { href: "/club", label: "El Club" },
  { href: "/contacto", label: "Contacto" },
];

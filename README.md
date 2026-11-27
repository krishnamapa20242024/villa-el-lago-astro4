# Club Deportivo Villa El Lago · Astro 4 + Tailwind CSS 4

Requiere Node 18.17 o superior.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # salida en dist/
```

- `src/env.d.ts` · tipos de Astro
- `public/` · favicon e imágenes estáticas (`public/img/`)
- `src/layouts/MainLayout.astro` · layout compartido (Navbar + Footer + <slot />)
- `src/components/Navbar.astro` · enlace activo según la ruta (`aria-current="page"`)
- `src/data/` · partidos, resultados, noticias, galería, logros, contacto, directiva
- `src/pages/` · inicio, equipo, calendario, noticias, galeria, club, contacto
- Colores del club: `src/styles/global.css` (bloque `@theme`)
- Para agregar un resultado: añade un objeto a `src/data/resultados.ts`; las estadísticas se recalculan solas.
- GitHub Pages: descomenta `site` y `base` en `astro.config.mjs`.

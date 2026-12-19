# Maestría en Gestión Punilla — landing

Landing de una sola página hecha con [Astro](https://astro.build) y [Tailwind CSS](https://tailwindcss.com).
Genera un sitio 100 % estático (HTML + CSS, con un script mínimo para el menú en celulares).

## Cómo trabajar

Necesitás Node.js 22 o más nuevo.

```bash
npm install       # una sola vez
npm run dev       # vista previa con recarga en http://localhost:4321
npm run build     # genera el sitio final en dist/
npm run preview   # sirve dist/ para revisarlo antes de publicar
```

## Dónde se edita cada cosa

| Qué | Dónde |
| --- | --- |
| Textos y datos de la carrera (plan, objetivos, requisitos, contacto, validez) | `src/data/carrera.ts` |
| Próxima cohorte (inicio, cursado, aranceles, coordinación) | `src/data/carrera.ts` (objeto `cohorte`) |
| Secciones de la página | `src/components/*.astro` |
| Colores, tipografía y botones | `src/styles/global.css` (bloque `@theme`) |
| Logos | `public/img/` |
| Foto del inicio | `src/assets/sede-san-antonio-de-arredondo.jpg` (Astro genera versiones AVIF/WebP livianas al compilar) |

Los textos se escriben sin género (por ejemplo, "equipos directivos" en lugar de "directivos").

### Logos

Los logos se buscan en `public/img/` con estos nombres (sirven `.svg`, `.png` o `.webp`):

- `logo-hya` — Facultad de Humanidades y Artes, UNR
- `logo-muni-saa` — Municipalidad de San Antonio de Arredondo

Se usan en blanco sobre fondo de color, así que conviene la versión en blanco o monocroma clara del logo.

## Publicar

- **Netlify:** conectá el repo. `netlify.toml` ya define `npm run build` y la carpeta `dist`.
- **Vercel:** importá el repo; detecta Astro solo. No hace falta configurar nada.
- **GitHub Pages:** subí el proyecto a un repo, y en *Settings → Pages → Source* elegí *GitHub Actions*.
  El workflow `.github/workflows/deploy.yml` compila y publica en cada push a `main`.
  Si usás un dominio propio o un repo `usuario.github.io`, cambiá `BASE_PATH` a `/` en ese archivo.

Paleta y tipografía tomadas de la web de la Facultad de Humanidades y Artes (UNR):
`#5c6483`, `#2f5aae`, `#f4f5f7`, `#272626`, tipografía Inter y botones con esquinas de 3px.

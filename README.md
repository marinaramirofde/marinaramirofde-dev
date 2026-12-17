# Marina Ramiro Portfolio

Portfolio profesional bilingue de Marina Ramiro, creado con Astro, TypeScript y Three.js.

## Desarrollo

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Personalizacion

- `src/config/portfolio.config.ts`: identidad, dominio, secciones, enlaces, formulario, intro XR.
- `src/i18n/es.ts` y `src/i18n/en.ts`: textos centralizados.
- `src/data/*.ts`: servicios, skills, redes y galeria.
- `src/content/*`: contenido ampliable para proyectos, investigacion, eventos y charlas.

Los enlaces reales de redes, CV, comunidad y formulario estan preparados como campos vacios para completarlos cuando esten disponibles.

## GitHub Pages

El workflow de `.github/workflows/deploy.yml` genera el sitio con Astro y lo publica en GitHub Pages.

Si el repositorio usa una ruta tipo `usuario.github.io/repositorio`, define `BASE_PATH=/repositorio` en el workflow o en las variables del entorno.

## Identidad profesional y SEO

- `site.config.mjs`: origen y subruta públicos. Por defecto utiliza el alojamiento GitHub Pages actual. Para migrar a un dominio verificado, cambia `SITE_URL` y `BASE_PATH` conjuntamente; no cambies las canónicas sin publicar y redirigir el sitio.
- `src/data/professional-profile.ts`: hechos profesionales públicos, formación, periodos y perfiles oficiales. Las áreas de crecimiento se mantienen separadas de `knowsAbout`.
- `src/config/portfolio.config.ts`: enlaces profesionales utilizados por `sameAs` y los componentes de contacto.
- `src/seo/metadata.ts`: metadatos por ruta, indexabilidad, imágenes sociales y catálogo del sitemap. Al crear una página, añade su entrada; la comprobación detecta páginas ausentes del sitemap.
- `src/seo/structured-data.ts`: grafo JSON-LD con identificadores estables y serialización segura.
- `src/components/seo/SeoHead.astro`: títulos, descripciones, canónicas, Open Graph, Twitter Cards y JSON-LD renderizados en el HTML inicial.
- `src/pages/sitemap.xml.ts`, `sitemap-index.xml.ts` y `robots.txt.ts`: documentos de rastreo generados durante la compilación.
- `public/social/professional-profile.svg` y `.png`: tarjeta social de identidad; no es una fotografía ni se utiliza como retrato en `Person`.

`npm run build` ejecuta Astro Check, genera la web y verifica el HTML con `scripts/check-seo.mjs`. Para repetir solo las comprobaciones sobre `dist`, usa `npm run check:seo` con las mismas variables de publicación que en la compilación.

El selector ES/EN mantiene las traducciones en el navegador; actualmente no hay URLs inglesas independientes. Los metadatos y el sitemap representan el HTML inicial en español. No se declaran versiones `hreflang` inexistentes.

En GitHub Pages con una subruta, el `robots.txt` del proyecto no sustituye al de la raíz del host. Envía el sitemap directamente en Search Console y Bing Webmaster Tools. Consulta `docs/seo-identity-report.md` para el informe y los pasos de publicación y verificación.

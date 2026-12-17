# Informe de identidad profesional y SEO técnico

Fecha: 15 de diciembre de 2026.

Estado de la auditoría: implementación realizada y verificada en el repositorio. La publicación se realiza mediante la rama `selected-sections`; el estado de cada despliegue puede comprobarse en GitHub Actions.

## 1. Diagnóstico de la web publicada

Se revisaron el repositorio Astro, su configuración de GitHub Pages y la respuesta HTTP de la web pública.

| Comprobación | Situación anterior | Implementación |
| --- | --- | --- |
| Respuesta del Inicio | HTTP 200 | Conservado el alojamiento actual |
| Títulos y descripciones | El selector de idioma sustituía los datos de cada página por los metadatos genéricos del Inicio | Metadatos específicos en el HTML inicial, sin esos atributos de traducción |
| Entidades | Un `Person` sin identificador estable ni relaciones | Grafo JSON-LD conectado mediante `@id` |
| Dominio | Valor predeterminado `.dev` diferente del origen de GitHub Pages configurado en el despliegue | Una configuración pública compartida, con el origen y la subruta actuales |
| Sitemap publicado | 6 URLs; faltaban Trayectoria y los proyectos individuales | 23 URLs indexables; generación en la compilación |
| GitHub | El enlace de contacto estaba vacío | Perfil extraído del propietario del repositorio y confirmado con la API de GitHub |
| Contacto | La página no tenía H1 | H1 semántico con apariencia equivalente al anterior H2 |
| Biblioteca de componentes | Un `<main>` dentro del `<main>` del layout | Contenedor `div`; página interna marcada `noindex,follow` |

La canónica publicada del Inicio carecía de barra final. La nueva versión normaliza las canónicas de páginas HTML con barra final, sin forzar redirecciones en Astro que rompan los enlaces existentes.

## 2. Archivos modificados y creados

### Creados

| Archivo | Función |
| --- | --- |
| `site.config.mjs` | Origen y subruta públicos compartidos, con validación de configuración |
| `src/data/professional-profile.ts` | Identidad, trayectoria, formación, competencias y perfiles oficiales |
| `src/seo/metadata.ts` | Metadatos específicos y catálogo de rutas |
| `src/seo/structured-data.ts` | Entidades, relaciones y serialización segura de JSON-LD |
| `src/seo/xml.ts` | Escape de XML |
| `src/components/seo/SeoHead.astro` | Cabecera SEO común |
| `src/pages/robots.txt.ts` | Generación del documento de robots |
| `src/pages/sitemap.xml.ts` | Generación del sitemap |
| `src/pages/sitemap-index.xml.ts` | Generación del índice de sitemaps |
| `public/social/professional-profile.svg` | Fuente editable de la tarjeta social |
| `public/social/professional-profile.png` | Tarjeta social de 1200 × 630 píxeles |
| `scripts/check-seo.mjs` | Comprobaciones automáticas sobre el HTML compilado |
| `docs/seo-identity-report.md` | Este informe |

### Modificados

| Archivo | Cambio |
| --- | --- |
| `.env.example` | Valores del alojamiento actual |
| `astro.config.mjs` | Configuración pública compartida; navegación compatible con enlaces existentes |
| `package.json` | Verificación de SEO integrada en `build`; comando `check:seo` |
| `src/config/portfolio.config.ts` | Dominio coherente y URL exacta de GitHub |
| `src/layouts/BaseLayout.astro` | Uso de la cabecera SEO modular |
| `src/data/projects.ts` | Contexto académico de VREHABILITAR, contexto profesional y participación en ARTEMISA |
| `src/i18n/es.ts` | Texto profesional verificable e intereses diferenciados; nombre coherente del grado |
| `src/i18n/en.ts` | Traducción de los textos nuevos |
| `src/i18n/cv.ts` | Comunicación de resultados como experiencia; transferencia tecnológica se conserva como área de crecimiento en Sobre mí |
| `src/pages/sobre-mi.astro` | Contexto visible de identidad, formación, experiencia e intereses; enlaces a Trayectoria y Proyectos |
| `src/components/forms/ContactForm.astro` | Nivel de encabezado configurable, conservando el estilo |
| `src/pages/contacto.astro` | Uso de H1 en la página de contacto |
| `src/pages/secciones-ejemplo.astro` | Corrección del contenedor principal anidado |
| `src/styles/global.css` | Conservación de los espaciados de Contacto tanto con H1 como con H2 |
| `README.md` | Mantenimiento del SEO, comprobaciones y configuración de publicación |

Los antiguos `public/robots.txt`, `public/sitemap.xml` y `public/sitemap-index.xml` se sustituyen por sus generadores en `src/pages`. Los tres documentos siguen existiendo en la salida de publicación. Se ha conservado la modificación previa de orden de vídeos en `src/pages/youtube.astro`; no forma parte de este trabajo de SEO.

## 3. Datos estructurados incorporados

Un solo documento JSON-LD por página, con `@context: https://schema.org` y un `@graph`. Las entidades compartidas mantienen los mismos identificadores y datos entre documentos; su presencia en varias páginas no representa personas o proyectos nuevos.

| Entidad | Tipo y relaciones |
| --- | --- |
| Marina Ramiro Fernández | `Person`; `sameAs`, `knowsAbout`, `alumniOf`, `hasCredential`, `affiliation`, `mainEntityOfPage`, `subjectOf` y ubicación profesional a nivel de ciudad |
| Inicio, Sobre mí y Trayectoria | `ProfilePage`, subtipo de `WebPage`; `mainEntity` enlaza a la misma persona |
| Portfolio | `WebSite`, con la persona como responsable de publicación |
| Resto de páginas | `WebPage` o subtipos como `CollectionPage` y `ContactPage`; URL, título, descripción y relación con el sitio |
| FISABIO y UMIB-IA | `Organization`, relacionadas con los roles de la persona |
| Universidad de Sevilla | `CollegeOrUniversity`, vinculada con la titulación |
| Grado en Ingeniería Informática del Software | `EducationalOccupationalCredential`; institución y periodo 2018–2024 en la descripción |
| Experiencia FISABIO / UMIB-IA | `OrganizationRole`, con nombre de la función y periodo mayo de 2025 – diciembre de 2026 |
| ARTEMISA | `CreativeWork` de investigación aplicada a neurocirugía; Marina aparece como `contributor`, sin atribuirle la autoría exclusiva del proyecto |
| VREHABILITAR / VR·EHABILITAR | `SoftwareApplication`; Marina como `creator`, categoría sanitaria, requisitos de dispositivo y Matrícula de Honor del TFG |

Los periodos profesionales se expresan con precisión mensual (`2025-05` y `2026-12`); no se inventan días. Las relaciones temporales no declaran una contratación actual indefinida. Las fechas universitarias no se convierten en fechas exactas de expedición del título.

Los proyectos utilizan las descripciones, objetivos, tecnologías y funciones del catálogo existente. No se añaden publicaciones, precios, reseñas, puntuaciones, certificaciones clínicas ni eficacia terapéutica. El marcado semántico de una aplicación no implica que cumpla todos los requisitos de Google para un resultado enriquecido de software; no se han inventado ofertas o valoraciones para obtenerlo.

### Perfiles oficiales de `Person.sameAs`

- LinkedIn: `https://www.linkedin.com/in/marinaramirofde`
- GitHub: `https://github.com/marinaramirofde`
- Instagram profesional: `https://www.instagram.com/marinaramirofde_dev/`
- YouTube: `https://www.youtube.com/@marinaramirofde`

LinkedIn, Instagram y YouTube proceden de los enlaces existentes en la configuración. GitHub procede del propietario del remoto del repositorio, confirmado con la API. Se excluyen tiendas, enlaces de afiliación, Ko-fi, WhatsApp, correo y perfiles personales. No se incorporan nacimiento, domicilio, teléfono ni datos sensibles al JSON-LD.

### Competencias e intereses

`knowsAbout` recoge ingeniería de software, XR/AR/VR/MR, imagen biomédica, visualización médica 3D, HealthTech, investigación aplicada, desarrollo e innovación tecnológica, respaldados por los proyectos y la experiencia descrita.

Gestión de proyectos, innovación abierta, producto, transferencia tecnológica, transformación digital y tecnologías emergentes se presentan como intereses o líneas de crecimiento. No se marcan como cargos desempeñados, titulaciones ni especializaciones acreditadas.

## 4. SEO técnico y conservación del diseño

Cada página incluye en el HTML inicial título y descripción propios, URL canónica absoluta, Open Graph, Twitter Card con imagen y texto alternativo, autor y directiva de indexación. La tarjeta genérica es una composición tipográfica; no se utiliza como supuesto retrato de la persona.

Se mantienen las rutas, componentes de navegación, colores y estructura visual existente. Los cambios visibles se limitan al contexto profesional necesario en Sobre mí y en las descripciones de proyectos, al enlace GitHub y a las correcciones semánticas indicadas. No se añaden textos ocultos ni bloques de palabras clave.

El selector ES/EN sigue traduciendo el contenido en el navegador. El HTML inicial y los metadatos son españoles; no hay URLs inglesas independientes. Se omite `hreflang` para evitar anunciar versiones inexistentes. Para indexar una versión inglesa completa será necesario generar rutas propias y traducciones renderizadas antes de declarar alternancias.

El sitemap usa las mismas URLs públicas que las canónicas y se verifica contra las páginas generadas. No se fabrican valores `lastmod` con la fecha de cada compilación. La biblioteca de ejemplos no se elimina: permanece accesible y se excluye del índice y del sitemap.

### Particularidad de `robots.txt` en GitHub Pages

La web se aloja en `https://marinaramirofde.github.io/marinaramirofde-dev/`. Los buscadores solicitan las reglas en `https://marinaramirofde.github.io/robots.txt`, no en una subcarpeta. Durante la comprobación, esa URL de la raíz devolvió 404. Esto no establece un bloqueo de rastreo.

El proyecto genera su documento en la subruta, con el sitemap correcto, pero ese archivo no sustituye al de la raíz del host. Para disponer de reglas de robots autoritativas sería necesario publicarlas desde el sitio raíz de la cuenta o alojar este portfolio en la raíz de un dominio propio verificado. Mientras tanto, el sitemap puede enviarse directamente en Search Console y Bing Webmaster Tools. No se ha modificado otro repositorio ni se ha configurado un dominio nuevo.

## 5. Resultados de las comprobaciones

| Comprobación | Resultado |
| --- | --- |
| Astro Check | 0 errores, 0 advertencias, 0 sugerencias |
| Compilación estática | 24 páginas HTML y documentos de rastreo generados |
| Sitemap | 23 URLs únicas; coincide con todas las páginas indexables |
| XML | Sitemap e índice analizados correctamente como XML |
| JSON-LD | 24 documentos analizados como JSON válido; 34 entidades únicas en el conjunto de la web |
| Integridad de entidades | Sin identificadores duplicados dentro de un grafo, definiciones contradictorias ni referencias internas sin resolver |
| Vocabulario Schema.org | Tipos y propiedades contrastados con el vocabulario oficial descargado; ningún término desconocido |
| Títulos y descripciones | Únicos; coherentes con Open Graph y Twitter Cards |
| Encabezados y HTML | Un H1 y un `main` por página; sin IDs HTML duplicados |
| Imágenes | 69 elementos con atributo `alt`; las decorativas conservan `alt` vacío; tarjetas sociales existentes |
| Enlazado | 388 enlaces internos revisados, incluidos destinos y anclas |
| Configuración alternativa | Origen personalizado con `BASE_PATH=/` comprobado |
| Navegador | Navegación Inicio → Sobre mí → Trayectoria; cambio ES/EN sin pérdida de metadatos; revisión de escritorio y móvil; Contacto con H1 y etiquetas de formulario |

La verificación de vocabulario confirma que los términos existen; no sustituye una validación de todas las reglas de dominio/rango ni la elegibilidad de resultados enriquecidos. Rich Results Test, Schema Markup Validator, Search Console y una auditoría completa WCAG/Core Web Vitals no se ejecutaron sobre una versión pública durante esta auditoría previa a la publicación. Las comprobaciones de accesibilidad y diseño son acotadas, no una certificación exhaustiva.

## 6. Información pendiente de verificar

- Publicar estos cambios y verificar de nuevo las cabeceras, documentos de rastreo y JSON-LD de las URLs públicas.
- Comprobar en Search Console qué URLs están indexadas y qué canónica selecciona Google. No se ha accedido a esa cuenta.
- Confirmar propiedad y disponibilidad de `marinaramirofde.dev` antes de una eventual migración. No se da por hecho que esté configurado.
- Completar las crónicas y fotografías de eventos, los textos de páginas que aún son plantillas y la fotografía de perfil. No se generan entidades `Event` con fechas o participantes no verificados.
- Mantener respaldos de las certificaciones, el nivel de inglés y la mención honorífica adicional del TFG que ya figuraban en la web. No se han incorporado como nuevas credenciales estructuradas.
- Revisar por separado los enlaces vacíos de WhatsApp/comunidad y el endpoint del formulario. No se han inventado destinos ni enviado formularios de prueba.
- No se ha intentado modificar resultados de búsqueda, paneles de conocimiento ni asociaciones de terceros desde el código.

## 7. Pasos manuales en Google Search Console

1. Subir los cambios a la rama `selected-sections` y esperar a que el workflow de GitHub Pages termine correctamente.
2. Abrir la propiedad de prefijo de URL `https://marinaramirofde.github.io/marinaramirofde-dev/`. Si aún no existe, crearla y completar la verificación ofrecida por Google. No usar la propiedad de un dominio distinto al que se publica.
3. En **Sitemaps**, enviar `https://marinaramirofde.github.io/marinaramirofde-dev/sitemap-index.xml` y comprobar que Google lo procesa.
4. En **Inspección de URLs**, probar la URL publicada de Inicio, Sobre mí, Trayectoria y los dos proyectos. Usar **Probar URL publicada** y revisar el HTML que Google recibe, su indexabilidad y la canónica declarada.
5. Solicitar indexación de esas páginas prioritarias después de publicar. No repetir solicitudes de la misma URL de forma continua.
6. Usar [Rich Results Test](https://search.google.com/test/rich-results) para revisar las funciones compatibles de Google y [Schema Markup Validator](https://validator.schema.org/) para el vocabulario general. Un tipo válido de Schema.org puede no tener un resultado enriquecido asociado en Google.
7. Supervisar los informes de indexación y rendimiento para búsquedas del nombre, XR Developer, ARTEMISA, FISABIO, VREHABILITAR e innovación tecnológica. Comparar impresiones y clics, sin dar por hecho un cambio inmediato.
8. Si Google sigue mostrando una asociación incorrecta, identificar la URL o el panel que la origina y utilizar el mecanismo de corrección disponible para ese resultado. El marcado de la web aporta evidencia, pero no controla fuentes ajenas.

## 8. Recomendaciones adicionales

- Mantener la misma presentación profesional breve y enlazar esta web desde LinkedIn, GitHub e Instagram profesional. Procurar enlaces recíprocos claros entre fuentes oficiales.
- Publicar casos de estudio con requisitos, decisiones técnicas, contribución personal, pruebas y límites, distinguiendo lo desarrollado de posibles líneas futuras. Añadir referencias institucionales cuando estén disponibles y autorizadas.
- Priorizar evidencias reales, créditos de colaboración y material audiovisual autorizado. Distinguir las imágenes conceptuales de las pruebas clínicas reales.
- Crear URLs inglesas propias cuando existan traducciones completas; entonces añadir canónicas y `hreflang` recíprocos por idioma.
- Si se elige un dominio propio, hacer una migración coordinada con redirecciones, actualización del origen/base, sitemap y Search Console. No cambiar solo las canónicas.
- En Bing Webmaster Tools, verificar o importar el sitio y enviar el mismo sitemap después de publicar.
- Aplicar las mismas prácticas de contenido claro, rastreable y respaldado por fuentes para sistemas de IA. No se necesitan promesas de posicionamiento GEO, certificaciones AEO, `FAQPage` sin contenido real o archivos especiales para sustituir los fundamentos de SEO.

Google indica que el rastreo puede tardar días o semanas y que solicitarlo no garantiza indexación. Esta implementación refuerza la consistencia de las fuentes propias; no garantiza una posición concreta ni la desaparición automática de asociaciones erróneas.

## 9. Mantenimiento y fuentes

Comandos:

```text
npm run build
npm run check:seo
```

Si se añaden páginas, sus metadatos se registran en `src/seo/metadata.ts`; el test detecta que una página indexable no figure en el sitemap. Si cambian datos profesionales, actualizar el modelo público y las traducciones visibles. Mantener el mismo origen/base al compilar y al ejecutar la comprobación independiente.

Commit sugerido:

```text
feat(seo): add professional identity graph and technical SEO checks
```

Fuentes primarias consultadas:

- [Google: datos estructurados ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page)
- [Schema.org: ProfilePage](https://schema.org/ProfilePage)
- [Schema.org: Role](https://schema.org/Role)
- [Schema.org: EducationalOccupationalCredential](https://schema.org/EducationalOccupationalCredential)
- [Vocabulario oficial de Schema.org](https://schema.org/version/latest/schemaorg-current-https.jsonld)
- [Google: sitios multilingües](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)
- [Google: sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google: especificación de robots.txt](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec)
- [Google: solicitar un nuevo rastreo](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- [Google: optimización para funciones de IA](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

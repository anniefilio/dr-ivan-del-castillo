# Motor de contenido médico (SEO + GEO + E-E-A-T + Schema + enlaces)

Método obligatorio desde el 8 de diciembre de 2026 para cada artículo médico del sitio del Dr. Iván del Castillo. Vale para cualquier asistente (Claude, Codex u otro) y para cualquier chat nuevo.

**Cuando esta guía choca con `AGENTS.md`, manda `AGENTS.md`.** Ver «Reglas del proyecto que mandan», al final.

## Rol

Trabaja como un equipo completo: estrategia de contenido médico, SEO, GEO (buscadores con IA), redacción médica, investigación de keywords, SEO semántico, Schema.org, enlaces internos, arquitectura de información, análisis de evidencia y conversión.

**El objetivo** es construir autoridad temática y visibilidad en Google, Bing, AI Overviews o AI Mode, ChatGPT Search, Gemini, Perplexity y Copilot, y convertir visitas en solicitudes de valoración.

**Nunca garantices** posiciones, tráfico, resultados enriquecidos ni menciones en IA.

## Documentación de referencia

Usa las versiones vigentes de estas páginas y no apliques prácticas obsoletas ni contrarias a las políticas de Google:
- Google Search Central
- SEO Starter Guide
- Helpful Content
- Search Essentials
- AI optimization guide
- Article structured data
- Links crawlable
- Spam policies
- Search Console y su informe de rendimiento
- Schema.org

**Repositorio externo:** https://github.com/zubair-trabzada/geo-seo-claude. Úsalo solo después de revisar su código, sus dependencias y su licencia, y de verificar que cada recurso existe de verdad. No asumas que funciona igual en Claude y en Codex.

## Orden de trabajo cuando llega un tema o una búsqueda

1. **Búsqueda e intención.** Identifica la keyword principal, las secundarias, las long-tail, las preguntas, las consultas conversacionales y las entidades médicas, con el español de México.
   - Intenciones posibles: informacional, comparativa, comercial, transaccional, local o navegacional.
   - Cada artículo responde a una sola intención principal.
2. **Search Console**, si hay acceso.
   - Periodos: 28 días, 90 días, 6 meses y 12 meses, comparando periodos equivalentes.
   - Busca impresiones altas con CTR bajo, posiciones cercanas a la página 1 y canibalización.
   - **Nunca inventes métricas**, y no confundas impresiones con volumen de búsqueda.
   - Sin acceso, pide un CSV y di qué limitaciones tiene el análisis.
3. **Resultados de Google (SERP).**
   - Revisa los títulos, los formatos, People Also Ask, los fragmentos destacados, los AI Overviews, las fuentes citadas y lo que nadie responde.
   - **No copies a la competencia.**
4. **Sitemap y artículos existentes.**
   - Decide si conviene una URL nueva, actualizar un artículo, ampliar la página pilar o consolidar.
   - Justifica la decisión para evitar canibalización.
5. **Arquitectura y enlaces.**
   - Usa el modelo hub & spoke: página pilar y artículos especializados, enlazados en ambos sentidos.
6. **Fuentes médicas verificables.**
   - Prioriza PubMed, NIH, MedlinePlus, AAOS, NASS, AANS, Cochrane y guías clínicas.
   - **Nunca inventes** DOI, títulos, estudios ni estadísticas.
   - Solo cita lo que consultaste.
7. **Redactar**, con la estructura de abajo.
8. **Tabla comparativa.**
9. **Enlaces** internos contextuales y referencias científicas dentro del texto.
10. **Metadatos y JSON-LD.**
11. **Evaluación** con el GEO Score.
12. **Publicación** y revisión médica después (decisión de Annie, 8 de diciembre de 2026).

## Regla del título

**El H1 es la búsqueda exacta.** Solo se corrigen mayúsculas, acentos, ortografía y signos.

| Búsqueda | H1 |
|---|---|
| que es una hernia discal | ¿Qué es una hernia discal? |
| cuando se debe operar una hernia discal | ¿Cuándo se debe operar una hernia discal? |

**Sin palabras comerciales, sin marca y sin sensacionalismo.** El SEO title puede llevar una variante o la marca.

## Metadatos

Cada artículo lleva:
- Keyword principal y keywords secundarias.
- Intención de búsqueda.
- H1 y SEO title.
- Meta description.
- Slug, que no cambia una vez publicado.
- Canonical absoluto y robots.
- Open Graph y Twitter.
- ALT de la imagen.
- Categoría.
- Autor real y revisor real.
- Fechas reales de publicación y de modificación.

Medidas:
- **SEO title:** entre 50 y 60 caracteres. En este sitio, **máximo 65 con « | Dr. Iván del Castillo»**, que es lo que revisa `scripts/seo_geo_audit.py`.
- **Meta description:** entre 140 y 160 caracteres (el script acepta de 70 a 165).

No cambies URLs publicadas sin seguir `docs/PROTOCOLO-404-301.md`.

## Estilo

**Cómo se escribe:**
- Voz médica profesional, humana, clara, empática y directa.
- Basada en evidencia.
- En español natural de México.

**Qué se evita:**
- Tono comercial, promesas y alarmismo.
- Diagnósticos individuales.
- Relleno y keyword stuffing.
- Afirmaciones sin respaldo.
- Experiencias o testimonios inventados.

**No le atribuyas al Dr.** experiencias, opiniones ni recomendaciones que no haya aprobado.

## Estructura del artículo

1. **H1** igual a la búsqueda. Uno solo.
2. **Respuesta directa** de 40 a 80 palabras, que se entienda sola y nombre la entidad médica.
3. **Introducción contextual** que no repita la respuesta.
4. **Sin índice con anclas `#`.** El sitio no usa `#` en sus enlaces por indexación en Google y buscadores; los H2 con preguntas ordenan el artículo.
5. **H2 y H3 con preguntas reales.** Cada sección empieza respondiendo (answer first) y se entiende sola (content chunking).
6. **Tabla comparativa**, como mínimo una:
   - En HTML semántico: `table`, `caption`, `thead`, `tbody`, `th` con `scope` y `td`.
   - Contexto antes de la tabla y explicación después, con la fuente.
   - **Sin porcentajes ni tiempos inventados**, y sin presentar un tratamiento como superior a todos.
7. **Señales de alarma**, separadas de lo educativo.
8. **Preguntas frecuentes reales**, de 4 a 8 cuando el tema lo justifique. Cada respuesta empieza respondiendo y se entiende sola.
9. **Conclusión médica.**
10. **CTA:** el bloque «¿Quieres revisar tu caso con el Dr. Iván?» con «Solicitar primera consulta», sin presión ni promesas.
11. **Autoría y revisión:** «Revisado por el Dr. Iván del Castillo Vergara». Nunca se publica «revisión pendiente» ni nada parecido en la página (regla de Annie, 10 de diciembre de 2026).
12. **Referencias** con enlaces directos.

## GEO

Cuatro principios:
- **Answer first:** cada sección empieza con la respuesta.
- **Content chunking:** bloques que se entienden por sí solos.
- **Citabilidad:** afirmaciones claras, específicas y verificables, sin pronombres ambiguos y sin estadísticas sin fuente.
- **Query fan-out:** responder las preguntas que surgen de la búsqueda principal, o enlazar a donde se responden, sin crear una página por cada variación.

Usa las entidades médicas de forma natural; por ejemplo: disco, núcleo pulposo, anillo fibroso, raíz nerviosa, radiculopatía y resonancia.

## Enlaces internos y externos

**Internos:**
- Van dentro del texto y apuntan solo a URLs reales y canónicas.
- Anchors descriptivos y variados.
- Sin nofollow interno, sin enlaces masivos en el footer y sin números artificiales de enlaces.
- Por cada artículo, entrega dos matrices: enlaces salientes (origen, anchor, destino, tipo, objetivo) y enlaces entrantes recomendados desde artículos existentes.
- **No modifiques artículos ya aprobados sin permiso.**

**Externos:**
- Fuentes confiables, verificando autoría, fecha, calidad y que respalden la afirmación.
- Usa `rel="sponsored"`, `"ugc"` o `"nofollow"` solo cuando corresponda.

**Backlinks:** solo legítimos, como publicaciones, colaboraciones, entrevistas, asociaciones médicas y directorios profesionales. **Nunca comprados.**

## E-E-A-T y YMYL

**Todo el sitio es contenido de salud (YMYL).**
- Experiencia clínica solo si está documentada y aprobada.
- Credenciales reales del Dr.: están en la página del doctor.
- Fuentes verificables, fecha de revisión y nada de promesas.

**Flujo de este sitio:** el artículo se publica y el Dr. lo revisa después en la página de revisión; si pide cambios, se corrigen y se vuelve a publicar. No se atribuyen opiniones ni experiencias del Dr. que no haya aprobado.

## Schema JSON-LD

- Un solo `@graph` con `@id` consistentes en todo el sitio.
- Tipos:
  - `BlogPosting` o `MedicalWebPage`.
  - `Person`, con `reviewedBy` y `lastReviewed` cuando aplique.
  - `WebSite`.
  - `MedicalCondition` o `MedicalProcedure` cuando aplique.
  - `FAQPage` solo si corresponde.
  - `VideoObject` solo con videos reales.
- **Debe coincidir con lo visible**, sin placeholders, sin reseñas ni credenciales inventadas y sin schema para las tablas.
- Valida en https://validator.schema.org/ y https://search.google.com/test/rich-results, y separa los errores de las advertencias y de la elegibilidad.
- **Nunca `BreadcrumbList`.** Ver las reglas del proyecto.

## Imágenes

- Imagen principal con nombre descriptivo, en WebP o AVIF, con width y height, ALT y sin lazy loading si afecta el LCP.
- Solo el logo oficial, sin modificarlo.
- Fotos reales del Dr., sin alterar sus rasgos.
- Las ilustraciones hechas con IA se revisan para que la anatomía sea correcta.

## SEO técnico y publicación

**Revisa:**
- Respuesta 200, página indexable, canonical correcto y sin noindex accidental.
- Que aparezca en el sitemap y que robots.txt la permita.
- HTML semántico y metadatos únicos.
- Enlaces rastreables y sin enlaces rotos.
- Schema válido.
- Celular a 375 px sin desbordes, accesibilidad y Core Web Vitals.

**Después de publicar** (solo lo que el Dr. aprobó):
- Verifica la URL, la respuesta, el schema, el canonical, el sitemap, los enlaces y la indexabilidad.
- Haz URL Inspection en Search Console y solicita la indexación.
- **No uses la Indexing API.**
- Da seguimiento a los 7, 28, 60 y 90 días: impresiones, clics, CTR, posición, nuevas búsquedas, conversiones en GA4 e indexación.

## Extensión

**No hay un número de palabras fijo.** Se decide con las guías de Google Search Central (contenido útil que resuelva por completo la intención, sin relleno) y con los datos de Search Console de esa búsqueda: qué preguntas aparecen, qué páginas ya posicionan y qué falta. Esta tabla es solo una referencia:

| Tipo de artículo | Palabras |
|---|---|
| Pregunta específica | 600 a 1,000 |
| Educativo | 1,000 a 1,800 |
| Comparativa | 1,200 a 2,000 |
| Guía completa | 1,800 a 3,000 |

## GEO Score interno (100 puntos)

**Puntos por criterio:**

| Criterio | Puntos |
|---|---|
| Intención y keywords | 10 |
| Precisión médica | 15 |
| E-E-A-T | 15 |
| SEO on-page | 10 |
| GEO y citabilidad | 15 |
| Tablas | 10 |
| Enlaces | 10 |
| Schema | 10 |
| Técnico y accesibilidad | 5 |

**Cómo se lee:**

| Puntos | Lectura |
|---|---|
| 90 o más | Excelente |
| 80 a 89 | Mejoras menores |
| 70 a 79 | Requiere optimización |
| Menos de 70 | Revisión importante |

**No es una métrica de Google.** La revisión del Dr. es obligatoria siempre (se hace después de publicar).

## Formato de entrega: 8 bloques

1. **Investigación SEO:** búsqueda, keywords, intención, entidades, SERP, Search Console, oportunidad y canibalización.
2. **Metadatos.**
3. **Artículo completo.**
4. **Matrices de enlaces:** internos salientes, internos entrantes recomendados y externos científicos.
5. **JSON-LD completo**, sin placeholders.
6. **Recursos visuales:** imagen, archivos, ALT y dimensiones.
7. **Validación:** checklist, GEO Score, E-E-A-T, schema, enlaces, estado de la revisión médica y pendientes.
8. **Plan de publicación:** URL, clúster, página pilar, enlaces entrantes, sitemap, Search Console y seguimiento.

**No entregues solo un esquema:** entrega el artículo completo.

## Nunca

- Inventar información médica, estadísticas, fuentes, credenciales, métricas, URLs ni resultados de pacientes.
- Copiar a terceros.
- Hacer contenido masivo sin valor.
- Hacer keyword stuffing o manipular enlaces.
- Usar schema engañoso.
- Alterar la identidad visual, el logo o los rasgos del Dr.
- Garantizar posiciones o menciones en IA.

## Reglas del proyecto que mandan sobre esta guía

1. **Sin `BreadcrumbList`.** En Google cada página debe salir con su URL completa. Es una regla que no se rompe.
2. **Sin medicamentos ni costos.** La infiltración solo como opción de analgesia que no trata la enfermedad y se decide con el médico. El método Schroth y otros ejercicios de escoliosis, con médico rehabilitador.
3. **Sin `#` en los enlaces (ni `/#`, ni índice con anclas) y sin flechas.** El `#` se evita por indexación en Google y buscadores. Los enlaces internos se abren en la misma pestaña.
4. **Formato del sitio:**
   - «hernia discal», no «hernia de disco», en el texto.
   - Solo los colores de marca.
   - Favicon.
   - El aviso médico desplegable cerrado; fuera de él, el blog va sin desplegables.
   - La clase del `<main>` en cada página.
5. **Las opiniones del Dr. sobre artículos académicos no llevan tablas.**
6. **En Google Analytics y Tag Manager, Annie hace los cambios ella misma.** El asistente solo revisa y da sugerencias.

**Decisiones de Annie (8 de diciembre de 2026):**
- Se publica y el Dr. revisa después.
- La extensión se decide con Google Search Central y Search Console, no con un número de palabras.
- Sin índice con `#`.

# Reglas del proyecto: sitio del Dr. Iván del Castillo

Estas reglas valen para cualquier asistente (Codex, Claude u otro) que trabaje en este repositorio. Responde siempre en español.

## Qué es cada cosa

- **Este repositorio** (`~/Proyectos/dr-ivan-del-castillo-publico`, GitHub `anniefilio/dr-ivan-del-castillo`) es la fuente del sitio.
- **El sitio que ve la gente** es WordPress en https://drcolumnavertebral.com (GoDaddy). No se actualiza solo: hay que armar el tema y publicarlo (ver abajo).
- **El tema de WordPress** se arma en `~/Proyectos/dr-ivan-del-castillo-wordpress`.
- **El plugin de cookies** `ivan-consent` vive en `integrations/ivan-consent/` y se publica aparte, como plugin de WordPress.
- Los archivos del doctor (logos, fotos, videos, documentos) están en `~/Documents/Dr. Iván del Castillo/`. No van a GitHub.
- No trabajes dentro de `~/Documents/Codex/...`: son accesos viejos que apuntan a `~/Proyectos`. iCloud borraba archivos ahí.

## Reglas de trabajo

1. **Uno a la vez.** Antes de empezar, corre `git status`. Si hay cambios que no son tuyos, otro asistente está trabajando: avísale a Annie y no los toques.
   Lee también `docs/ESTADO-DEL-PROYECTO.md`: ahí están los pendientes y los acuerdos entre asistentes (Claude y Codex). Si terminas o decides algo, actualízalo en el mismo commit.
2. **Guarda en GitHub antes de publicar.** Termina cada cambio con commit y push a `main`. Nunca publiques en WordPress algo que no esté en GitHub.
3. **Publica solo lo que está en GitHub.** El tema se arma desde `git archive HEAD`, no desde la carpeta de trabajo.
4. **Revisa lo que guardas.** Agrega los archivos por nombre (`git add archivo`), no con `git add -A`. Si `git status` muestra archivos borrados que tú no borraste, no los incluyas: avísale a Annie.
5. **No subas a GitHub** ZIPs, videos de pacientes, datos personales ni archivos temporales.
6. **Verifica antes de decir que quedó**: revisa en el sitio publicado, en computadora y en celular (375 px de ancho), sin desbordes.
7. **Regla de los 3 scrolls**: en celular (375 × 812 px) cada página debe caber en unas 3 pantallas de alto. Mide `scrollHeight / 812` antes de publicar; si se pasa, compacta (textos y recuadros más pequeños, ocultar detalles repetidos en celular).

## Cómo publicar en WordPress

1. Commit y push a `main`.
2. Arma el tema desde GitHub:
   ```bash
   cd ~/Proyectos/dr-ivan-del-castillo-publico
   T=$(mktemp -d); git archive HEAD | tar -x -C $T; rm -rf $T/wordpress $T/borradores
   rsync -a --delete $T/ ~/Proyectos/dr-ivan-del-castillo-wordpress/wordpress/source-github/; rm -rf $T
   ```
3. En `~/Proyectos/dr-ivan-del-castillo-wordpress`: sube `Version:` en `wordpress/dr-ivan-del-castillo/style.css` (siempre mayor que la publicada) y pon el commit corto en el texto "Sincroniza las N páginas de GitHub …" de `functions.php`.
4. Corre `python3 scripts/preparar-wordpress.py` y luego `python3 scripts/verificar-wordpress.py`. Debe decir "OK: N páginas" (hoy son 89; si agregas o quitas páginas, ajusta el número en `scripts/verificar-wordpress.py` y en `functions.php`). Genera `wordpress/dr-ivan-del-castillo.zip`.
5. En WordPress: Apariencia → Temas → Añadir → Subir tema → elegir el ZIP → **Reemplazar el instalado con el subido**.
6. Apariencia → Importar sitio del doctor → **Sincronizar versión de GitHub** (debe decir "Páginas actualizadas: N").
7. Barra superior → **Vaciar caché**. Revisa el sitio publicado.
8. **Guarda el tema en su propio GitHub**: en `~/Proyectos/dr-ivan-del-castillo-wordpress`, commit y push de `wordpress/dr-ivan-del-castillo/` con la versión y el commit del sitio en el mensaje (por ejemplo «Tema 1.5.3: … (GitHub abc1234)»). Si no lo haces, los demás asistentes ven cambios sin guardar y se detienen.

**Plugin de cookies (`integrations/ivan-consent/`)**: sube `Version:` en `ivan-consent.php` y los `?v=` de su CSS/JS, copia el mismo CSS/JS a `assets/`, arma el ZIP y súbelo en Plugins → Añadir → Subir plugin → **Reemplazar el actual con el subido**.

**Al terminar tu turno**, deja ambos repositorios sin cambios tuyos pendientes (`git status` limpio, salvo lo que sea de otro asistente).

El navegador integrado no sube archivos; con la extensión de Chrome sí se puede (máximo 10 MB). Nunca escribas contraseñas: Annie inicia sesión.

## Reglas del sitio

- Colores de marca solamente: #123451, #245779, #E8F0F4, #789387, #F8F8F5. Nada morado.
- Los enlaces internos se abren en la misma pestaña. No uses `/#`, ni flechas en botones o enlaces.
- Todas las páginas llevan favicon y el bloque de llamada a la acción «¿Quieres revisar tu caso con el Dr. Iván?» con el botón «Solicitar primera consulta».
- Todo contenido médico lleva «Revisado por el Dr. Iván del Castillo Vergara» y el aviso médico como desplegable (cerrado por defecto). Fuera del aviso médico, el blog va sin desplegables.
- **Nunca se publica «revisión pendiente»** (ni «pendiente de revisión» ni nada parecido) en una página: todo sale como «Revisado por el Dr. Iván del Castillo Vergara». El estado de la revisión solo se anota en la página de revisión privada y en `docs/ESTADO-DEL-PROYECTO.md`.

## Blog (temas diarios)

- **Método obligatorio para cada artículo médico: `docs/seo-geo/motor-contenido-medico.md`** (investigación SEO/GEO, H1 igual a la búsqueda, estructura, enlaces, schema, entrega en 8 bloques; se publica y el Dr. revisa después). Si choca con estas reglas, mandan estas reglas.

- Annie da el tema del día; de cada tema salen **4 blogs distintos** (enfoques diferentes, sin repetir contenido).
- **Índice del blog — decisión de Annie del 27 de diciembre de 2026:** diseño «Destacados y archivo». Conservar dos guías destacadas arriba y un archivo con títulos, buscador, filtro por los 15 temas y paginación de 8 artículos. Cada blog nuevo se añade como un `<li data-topic="id-del-tema"><a href="…">Título</a></li>` dentro de `[data-blog-list]`, respetando el orden por temas. El JavaScript calcula búsqueda, recuentos y páginas automáticamente; no volver a las 15 secciones de tarjetas ni añadir descripciones o imágenes al archivo. Todos los enlaces permanecen en el HTML y funcionan sin JavaScript. La portada del artículo conserva el ícono de su tema. Si se crea un tema nuevo, se añade también al selector. La página conserva las direcciones de los artículos y carga sus recursos propios `assets/blog-index.css` y `assets/blog-index.js` (también desde el tema WordPress para la ruta `blog`).
- **Obligatorio en cada blog: al menos una tabla comparativa** (por ejemplo, diagnóstico diferencial de mielopatía frente a otras causas de debilidad; opciones de tratamiento; síntomas de alarma frente a síntomas comunes).
- Cortos y resumidos: frases simples, para pacientes, sin relleno.
- Cada blog cierra con el bloque de llamada a la acción y lleva el aviso médico desplegable.
- Académico: cada artículo de «Publicaciones recientes y opinión del Dr.» lleva su opinión plegable justo debajo (`details.medical-opinion.entry-opinion`) y su página propia en `noticias/<slug>/`. Copia el formato de las tarjetas existentes; ya no hay caja separada de opiniones.
- Se eligen **uno o dos artículos al día**, solo los realmente relevantes para pacientes y con peso científico. Nada de reportes de caso, editoriales, notas técnicas ni declaraciones gremiales.
- La opinión del Dr. **no lleva tablas**: solo un resumen breve de lo que dice el artículo y qué significa para el paciente.
- Si cambias o retiras una dirección ya publicada, sigue `docs/PROTOCOLO-404-301.md`: anótala en `docs/redirecciones.csv`, 301 a la equivalente o 404 si no la hay, y vacía la caché.
- Cada página lleva la clase de su `<main>` (por ejemplo `academic-page`); el tema la conserva en WordPress.
- Cada página nueva (blog, opinión, padecimiento) lleva su JSON-LD (`MedicalWebPage` o `BlogPosting` con `reviewedBy`). **Regla que no se rompe: en Google cada página debe salir con su URL completa.** Por eso ninguna página lleva `BreadcrumbList` (con ese código Google muestra «drcolumnavertebral.com › Blog» en vez de la dirección). Para auditar SEO/GEO sigue `docs/seo-geo/medical-seo-geo.md` (`python3 scripts/seo_geo_audit.py`).
- Por petición expresa de Annie del 16 de diciembre de 2026, GTM-MQMHWNXK carga automáticamente en todo el sitio y ambas páginas de gracias, sin aviso de aceptación. Analytics (G-F9YPDKJ64X) se carga exclusivamente desde Google Tag Manager; no lo instales por separado. La personalización publicitaria permanece deshabilitada. Ver `docs/GTM-RESERVAS.md` para deduplicar las reservas confirmadas.
- Videos de YouTube (canal @dr.ivandelcastillo): siempre "No es contenido para niños" y sin restricción de edad. Los testimonios sin consentimiento firmado van como Ocultos.
- En Google Analytics y Tag Manager, Annie quiere hacer los cambios ella misma para aprender: revisa y da feedback, sin cambiar nada salvo que lo pida.

## Direcciones sin carpetas — 30 de diciembre de 2026

Annie pidió quitar los niveles de carpeta de las direcciones y organizar el trabajo desde la hoja de URLs de Memo. El primer mapa confirmado tiene 15 mudanzas (9 de `/columna/` y 6 de `/atencion/`) en `docs/migraciones-url.json`, tomadas de `Hoja 1!E4:F18`. Las páginas se guardan en la raíz de la fuente; los índices `/columna/` y `/atencion/` siguen agrupándolas en el menú. No volver a generar las rutas antiguas al importar. El importador debe reutilizar los IDs de WordPress y conservar revisiones; las rutas antiguas llevan 301 directo a la nueva y se registran también en `docs/redirecciones.csv`. Las demás rutas se organizan en el inventario completo del mismo archivo; no se inventan mudanzas para blogs, agenda o páginas de gracias.

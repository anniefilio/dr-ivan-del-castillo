# Auditoría del sitio y captación quirúrgica — 24 de diciembre de 2026

**Objetivo:** aumentar las consultas de pacientes con intención quirúrgica y mantener los blogs educativos para SEO y GEO. La evaluación es de lectura sobre el sitio publicado; no se modificaron páginas, cuentas, etiquetas ni anuncios.

## Resumen ejecutivo

El sitio está técnicamente sano en las comprobaciones realizadas: 162 de 162 URL del sitemap responden HTTP 200, cada página tiene su canonical correspondiente, un único H1 y metadatos sociales, y no hay `noindex`, JSON-LD inválido ni `BreadcrumbList` detectados. El 23 de diciembre se publicó el tema 1.5.93. El siguiente esfuerzo debe centrarse en el recorrido entre las páginas quirúrgicas y la agenda, que dispone de horarios reales.

## Captación y versión móvil

Prueba de 12 URL a 375 × 812 y 1440 × 812, sin desplazamiento horizontal en ninguna. «Primer acceso» mide la posición vertical del primer enlace de reserva o consulta dentro del contenido principal, excluyendo cabecera y pie. Las alturas son aproximadas y pueden variar con las fuentes y los componentes dinámicos.

| Página | Pantallas de alto a 375 px | Primer acceso visible | Destino |
| --- | ---: | ---: | --- |
| [Inicio](https://drcolumnavertebral.com/) | 3.05 | 253 px | Agenda |
| [Cirujano de columna CDMX](https://drcolumnavertebral.com/cirujano-de-columna-cdmx/) | 3.21 | 342 px | Primera consulta |
| [Cuándo considerar cirugía](https://drcolumnavertebral.com/procedimientos/cuando-considerar-cirugia/) | 2.49 | 1,604 px | Primera consulta |
| [Fusión vertebral](https://drcolumnavertebral.com/procedimientos/fusion-vertebral/) | 2.46 | 1,583 px | Primera consulta |
| [Discectomía](https://drcolumnavertebral.com/procedimientos/discectomia/) | 2.58 | 1,677 px | Primera consulta |
| [Mínima invasión](https://drcolumnavertebral.com/procedimientos/minima-invasion/) | 2.48 | 1,599 px | Primera consulta |
| [Primera consulta](https://drcolumnavertebral.com/primera-consulta/) | 4.65 | 1,786 px | Agenda |
| [Agenda](https://drcolumnavertebral.com/agendar-cita/) | 1.36 | Calendario integrado | Selección de horario |
| [Contacto](https://drcolumnavertebral.com/contacto/) | 2.62 | 885 px | Agenda |
| [Índice del blog](https://drcolumnavertebral.com/blog/) | 11.69 | 9,079 px (CTA final de consulta) | Primera consulta |
| [Ciática que no se quita](https://drcolumnavertebral.com/blog/ciatica-que-no-se-quita/) | 5.07 | 3,650 px | Primera consulta |
| [Mielopatía cervical y cirugía](https://drcolumnavertebral.com/blog/mielopatia-cervical-cirugia/) | 6.04 | 4,440 px | Primera consulta |

Los CTA de las cuatro páginas de procedimientos aparecen aproximadamente al final de la segunda pantalla móvil. Además remiten a Primera consulta, en la que el botón que abre la agenda está por debajo de 2.2 pantallas. Se recomienda incorporar un botón de agenda directa dentro del encabezado de cada página comercial y otro acceso al cerrar, manteniendo el bloque de CTA de marca. En las páginas quirúrgicas, dar protagonismo a la experiencia acreditada del Dr., fotografía real, ubicación, información relevante sobre la consulta y objetivos individualizados de cirugía. Los criterios de candidatura, alternativas, recuperación y riesgos deben ser comprensibles y breves. Evitar prometer resultados.

El registro de Claude señala 216 de 775 clics publicitarios para Cuándo considerar cirugía (1–22 de diciembre). Es una referencia previa, no una lectura nueva de Ads. Priorizar esta URL, seguida de fusión vertebral y discectomía. La propuesta de portada continúa sin cambios mientras se mide el piloto de Cirujano de columna CDMX, iniciado el 23 de diciembre, con corte el 20 de enero. La variante de esta URL ya muestra el CTA en la primera pantalla móvil, cifra de opiniones y seguros.

## SEO y GEO

| Comprobación pública | Resultado |
| --- | --- |
| Sitemap y respuestas | 162/162 HTTP 200 |
| Canonical coherente, H1 único, indexabilidad técnica, Open Graph | 162/162 |
| Títulos que superan 65 caracteres | 64 (sin cambio frente al 17 de diciembre) |
| Descripciones fuera de 70–165 caracteres | 17 (sin cambio frente al 17 de diciembre) |
| Enlace con `/#` | 162 detecciones del script. En la muestra, es el enlace de pie a `/privacidad/#cookies`; destino 200 y ancla existente. No representa 162 errores de navegación. |
| JSON-LD inválido | 0 |
| BreadcrumbList | 0 |
| Rastreadores comprobados | 12/12 HTTP 200 y HTML visible con sus User-Agent; robots.txt permite acceder al contenido |
| llms.txt | HTTP 200, 3,294 bytes |

La longitud de títulos y descripciones es un criterio orientativo del script; no equivale a un error de Google ni demuestra impacto en el ranking. Los 64 títulos acortados del árbol de trabajo quedan excluidos según el acuerdo vigente. Conviene corregir metadatos de páginas prioritarias individualmente si los datos de búsqueda respaldan el cambio.

Tres perfiles del equipo y Agenda carecen de JSON-LD detectado. Los perfiles son candidatos a incorporar su marcado de perfil con datos verificados; la agenda es una utilidad y su falta de marcado no impide la reserva. La evaluación no verifica elegibilidad de resultados enriquecidos, ni presencia real de citas de marca en respuestas de IA. Los User-Agent simulados demuestran accesibilidad, no rastreo efectivo.

## Contenido educativo

En el índice público y sitemap se encontraron 84 artículos; todos tienen `BlogPosting`, revisión del Dr., fecha visible, tabla, aviso médico y CTA. De ellos, 73 tienen un encabezado de preguntas frecuentes y 81 un encabezado de fuentes o referencias (heurística del auditor, revisar manualmente los casos restantes). El puntaje interno medio de citabilidad es 60.2/100, una métrica propia de estructura y legibilidad. Hay además 24 opiniones académicas publicadas. El registro de revisión médica indica 93 blogs aprobados: la diferencia de nueve requiere contrastar el inventario de aprobación y las URL publicadas antes de concluir que falta contenido.

Continuar los blogs educativos en las 15 secciones por tema. Para cada tema, seguir el motor de contenido médico, con fuentes clínicas, respuestas directas, tablas comparativas, enlaces contextuales y revisión médica. En los temas de alta intención quirúrgica, conectar el artículo con el procedimiento apropiado, la segunda opinión o una valoración especializada. Ejemplos: hernia discal → discectomía; estenosis → descompresión; fusión cervical → fusión vertebral o evaluación especializada. Evitar crear una página que compita por la misma búsqueda cuando ya exista una URL adecuada.

## Agenda y medición

El calendario respondió HTTP 200 al consultar disponibilidad en móvil y escritorio. El próximo horario mostrado durante la prueba fue el lunes 4 de enero de 2027 a las 19:00, hora de Ciudad de México. Al seleccionarlo se abrió correctamente el formulario con nombre, apellidos, correo, teléfono, consentimiento y botón Confirmar cita. No se introdujeron datos ni se confirmó una reserva. La prueba previa de reserva y cancelación de 16 de diciembre está documentada por separado. La fecha disponible cambia según las reservas del consultorio.

Comparar el piloto del 23 de diciembre al 20 de enero contra los 28 días previos, separando canales y dispositivos. Indicadores: sesiones que empiezan en la URL, llegada a Primera consulta, llegada a Agenda, `appointment_confirmed`, tasa de citas confirmadas y, si existe registro clínico agregado, consultas quirúrgicas realizadas. Una cita no es una cirugía. El equipo de Annie conserva el control de Analytics y Google Ads. No se accedió a métricas privadas durante esta auditoría; por tanto no se presenta una tasa actual de conversión, posiciones de búsqueda, Core Web Vitals ni atribución de campañas como comprobadas.

## Plan de trabajo

| Prioridad | Acción |
| --- | --- |
| Alta | Preparar para Annie el borrador de Cuándo considerar cirugía (CTA arriba, prueba de confianza, experiencia, seguros, beneficios y riesgos equilibrados, recuperación y agenda directa). |
| Alta | Preparar fusión vertebral y discectomía con la misma lógica comercial y contenido específico. Mantener sus URL. |
| Alta | Continuar la publicación de blogs educativos y reforzar los enlaces contextuales hacia las páginas quirúrgicas. |
| Alta | Preparar una propuesta para acercar el botón de agenda en Primera consulta, y medir su efecto sin alterar el piloto sin decisión de Annie. |
| Media | Compactar el índice del blog y mejorar la navegación por temas; mantener acceso a todos los artículos. Revisar los CTA a mitad de los artículos largos. |
| Media | Contrastar los 93 blogs aprobados frente a las 84 URL de artículos públicos, y revisar manualmente los encabezados FAQ y fuentes que no detectó el auditor. |
| Media | Revisar los metadatos de las URL prioritarias con Search Console y medir Core Web Vitals y conversiones con datos reales. |

Publicación de los siguientes procedimientos sujeta al visto bueno de Annie y al acuerdo sobre el piloto. La línea educativa continúa, conforme a la decisión del equipo del 23 de diciembre.

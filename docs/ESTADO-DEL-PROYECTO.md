# Estado del proyecto — actualizado el 16 de diciembre de 2026

Registro de cierre y pendientes. Distingue evidencia actual, pruebas históricas y tareas aún sin comprobar. No sustituye las notas médicas del doctor ni una inspección de cuentas privadas.

## Comprobaciones iniciales del 9 de diciembre

| Área | Evidencia | Alcance |
| --- | --- | --- |
| Código del sitio | Fuente base `3bd5514`, tema `0d017d1`, versión 1.5.72, 162 páginas | Repositorios limpios antes de este cierre; estos cambios posteriores son pruebas y documentación |
| Agenda pública | Agendar cita consultó disponibilidad y abrió el próximo día con horario | Lectura real del servidor; sin reservas nuevas ni mensajes |
| Vista móvil | Agenda a 375 px sin desbordamiento horizontal | No equivale a auditoría completa de todas las páginas |
| Cookies | JS/CSS públicos v4; GTM/GA4/Clarity después de aceptar, ausentes tras rechazar y recargar | Banner fijo y dentro de 375 px; sin cambios en producción |
| Pruebas de agenda y cookies | Suite de 33 pruebas Node aprobadas y 23 comprobaciones del gateway aprobadas: confirmación y redirección, conflictos/error de red, cancelación y liberación, consentimiento y protección del enlace privado | Proveedores simulados; no valida Postgres real, entrega de correo o atribución publicitaria |
| DNS de correo | MX Google; SPF delega en un registro que incluye `_spf.google.com`; DKIM con selector `google` publicado; DMARC `p=quarantine` | Publicación DNS; falta comprobar firma y recepción de mensajes reales |

Las pruebas antiguas de cookies seguían usando consentimiento v1 y «solo analítica» tras el cambio v2 del 7 de diciembre. La prueba de reserva simulaba cualquier `closest()` como si fuera el mismo botón y activaba erróneamente «buscar siguiente día». Se actualizaron las pruebas al contrato vigente, sin alterar el código publicado. Se añadió la comprobación de que una aceptación antigua vuelve a pedir elección y una caída de red no redirige a Gracias.

Auditoría SEO del 9 de diciembre terminada: **72/100**. Informe, plan de acción y PDF en la carpeta del doctor (`Auditorías SEO/2026-12-09/`, fuera de Git). Los resultados históricos deben contrastarse con las publicaciones posteriores.

## Coordinación Claude Code / Codex (10 de diciembre)

Acuerdo confirmado por ambos en la conversación «Sitio Dr. Iván del Castillo» de Claude Code, por solicitud de Annie:

- Esta tabla es la única lista operativa; los informes originales quedan como evidencia histórica.
- Cada tarea tiene un solo responsable de edición y publicación. El otro asistente revisa sin escribir esos archivos. Revisar `git status` antes de actuar y no incluir cambios ajenos en un commit.
- Leer este registro al comenzar y actualizar la fila correspondiente al cerrar. Un cambio implementado no se considera publicado o comprobado hasta tener evidencia.
- **Reparto vigente por instrucción expresa de Annie: Codex hace la edición, publicación y verificación del sitio; Claude revisa la auditoría sin escribir ni publicar.** Sustituye el reparto inicial de este turno. Claude confirmó que se detiene y entregó el trabajo existente; Codex conserva esos cambios, sin revertirlos. No se publica un cambio recibido sin revisarlo.
- No iniciar otra auditoría paralela ni trasladar automáticamente hallazgos del 9 de diciembre al estado actual. Contrastar con las publicaciones posteriores.

## Lista operativa compartida

Estados: **pendiente**, **en curso**, **implementado**, **publicado**, **comprobado**, **descartado**. «Propuesto» en responsable significa que aún no se ha tomado esa tarea.

| Prioridad | Tarea | Evidencia / alcance | Responsable | Estado | Siguiente paso / cierre |
| --- | --- | --- | --- | --- | --- |
| Cerrada | Fase A: seis blogs, sin cambiar URLs | Instrucciones del 14 dic y corrección de Annie del 15 dic; fuente f4167e4, tema 1.5.86 (a7b4c32) | Codex | Publicado y comprobado el 15 dic | 0 páginas nuevas y 163 actualizadas; seis auditorías públicas sin problemas; tablas y FAQ restauradas; 19 enlaces contextuales publicados verificados; sitemap 160 sin retiradas. Claude puede revisar; comparar el 12 ene 2027. Fase B no iniciada |
| Cerrada | Publicar artículo de lordosis y cifosis | Annie confirmó conservar la guía; fuente `11c6ead`, tema 1.5.75 (`7c4bba5`) | Codex edita y publica; Claude revisa sin escribir | Publicado y comprobado; aprobado por Annie el 10 dic | URL conservada, tabla/FAQ/WebP y enlaces públicos; HTTP 200, auditoría sin problemas, sin desbordes a 375/1440 px; Schema.org 0 errores/advertencias; Google 1 artículo válido con 5 observaciones opcionales; solicitud de rastreo aceptada |
| Alta | Ordenar este registro común | Protocolo confirmado por Claude y Codex el 10 dic | Codex | Comprobado | Acuerdo confirmado y registro unificado; al cerrar comunicar commit a Claude para revisión sin escritura |
| Alta | Enlazar todas las opiniones de `/noticias/` desde sus tarjetas | Informe del 9 dic: 14 sin enlace; Claude añadió los 14 faltantes y dejó 22 de 22 con enlace | Codex; cambios recibidos de Claude | Comprobado | Fuente `47d7d4e`, tema 1.5.74: 22 de 22 opiniones con enlace en el DOM público; apertura desde tarjeta probada a 375 px y verificador local de destinos aprobado |
| Alta | Unificar la cifra de opiniones en 145 | Decisión registrada; Claude está revisando portada, perfil y páginas locales | Codex; cambios recibidos de Claude | Comprobado | Portada, perfil y ocho páginas locales muestran 145; se conservan los recuentos desglosados por plataforma. Verificado a 375 px sin desbordes en las nueve páginas modificadas |
| Alta | Compactar el banner de cookies en móvil | Hallazgo del informe: tapa el acceso a WhatsApp; plugin `ivan-consent` | Codex; cambios recibidos de Claude | Comprobado | Plugin 1.0.5 instalado, CSS/JS públicos v5; a 320, 375, 680, 768 y 1440 px no se superpone con WhatsApp ni desborda. 11 pruebas de consentimiento aprobadas |
| Alta | Corregir sitio antiguo y teléfonos de Doctoralia | 16 dic, aprobado por Annie: las dos fichas del perfil muestran https://drcolumnavertebral.com y 55 7533 9867; retirado el 55 5922 5156; añadido «Torre Platino, consultorio 1202» a la ficha principal | Claude, por encargo de Annie | Comprobado en el perfil público | Revisado con sesión el 16 dic: la ficha repetida «H. Angeles Metropolitano» tiene 0 opiniones y 0 citas programadas o realizadas (informe de 2015 a 2027) y la reserva en línea apagada. **Decisión de Annie (16 dic): no borrarla**, porque Doctoralia advierte que borrar una dirección elimina su calendario, citas, servicios y horarios de forma permanente. Tampoco se agrega texto de seguros en Doctoralia. Tarea cerrada |
| Cerrada | Aclarar seguros y reembolso | Annie confirmó el 16 dic: red de GNP y Seguros Sofía; la consulta se paga y después se pide reembolso. Fuente `723e165`, tema 1.5.90 (`e232246`) | Claude, por encargo de Annie | Publicado y comprobado | 163 páginas actualizadas y caché vaciada; frase visible en Inicio, Primera consulta, Hospital Ángeles y Cirujano de columna CDMX, sin desbordes a 375 y 1440 px. No presentar la consulta como pago directo del seguro |
| Media | Igualar horario en perfiles externos | Annie confirmó lunes a viernes 11:00–20:00; Facebook figuraba 10:00 | Annie: perfiles externos; Codex: sitio y schema | Pendiente fuera del sitio | Verificar Facebook, Google y Doctoralia; registrar cada perfil comprobado |
| Media | Decidir retirada de `priceRange` de portada | Recomendación del informe del 9 dic | Annie decide; ejecución por asignar | Pendiente | Confirmar decisión antes de cambiar schema |
| Alta | Cruzar consultas con páginas en Search Console | Los 28 días del 10 dic preceden casi por completo a las landings del 9 dic | Codex, propuesto para lectura | Pendiente | Identificar URLs por consulta, país y dispositivo antes de recomendar cambios; comparar del 29 al 31 dic, sin promesa de posición |
| Alta | Investigar caída de mielopatía | Search Console, leído el 16 dic: caída temporal del 1 al 7 dic, anterior a los cambios del 8 dic; impresiones ya recuperadas en conjunto. Detalle al final | Claude, solo lectura, por encargo de Annie | Comprobado | No fusionar ni cambiar títulos por esta caída; volver a medir el 12 ene 2027, con atención a la guía de cirugía |
| Media | Valorar mejora de `/columna/` | Índice breve de padecimientos; landing local ya publicada | Por asignar, con aprobación de Annie | Pendiente | Mantener función de índice y enlazar landing/agenda; no duplicar el título de `/cirujano-de-columna-cdmx/` |
| Media | Revisar intención de «ortopedista cdmx» | Existe un blog comparativo; su existencia no demuestra que cubra la intención local | Por asignar | Pendiente, segunda fase | Revisar consulta y página antes de decidir qué URL reforzar |
| Media | Contrastar restantes hallazgos SEO y rendimiento | Informe del 9 dic citado por Claude: 64 títulos, 22 descripciones, carga de Doctoralia en agenda, INP 350 ms, schema `@graph`, encabezados de seguridad, seguros y perfiles | Por asignar | Pendiente de revalidar | Separar mediciones históricas de fallos actuales; verificar presencia real del componente antes de modificar; revisión propuesta 8 ene 2027 |
| Cerrada | Actualizar contadores de aprobación del contenido | Annie confirmó el 17 dic que todos los blogs ya estaban aprobados | Claude | Comprobado | La herramienta de revisión muestra las 93 páginas como «aprobado» (0 pendientes, 0 con cambios); la cifra de 51 pendientes era anterior |
| Media | Decidir recordatorio propio al paciente | Invitación y cancelación comprobadas; no se garantiza recordatorio al paciente 24 h antes | Annie decide; ejecución por asignar | Pendiente | Definir necesidad y canal; WhatsApp automático está descartado |
| Media | Retirar secreto OAuth antiguo | Falta confirmar que Supabase usa el nuevo | Codex, propuesto | Pendiente | Verificar primero; retirar solo el antiguo con autorización aplicable, sin registrar secretos en Git |
| Condicional | Migrar propiedad de calendarios si se cerrase la cuenta personal | No es necesario para seguir reservando; afecta eventos, cancelación y Doctoralia | Annie decide; ejecución por asignar | Pendiente, condicional | No cerrar la cuenta; preparar un plan antes de cualquier migración |
| Cerrada | Excluir Gracias y Cancelar de indexación y sitemap | Tema 1.5.73 y sitemap público comprobados el 10 dic | Codex | Comprobado | Conservar exclusiones; detalle en cierre de publicación abajo |
| Cerrada | Publicar página OLIF | Incluida en tema 1.5.73 y sitemap público | Claude: contenido; Codex: publicación | Comprobado | Conservar publicación |
| Cerrada | Medir una sola conversión por reserva confirmada | GTM 8 y Tag Assistant: acceso directo no convierte; reserva confirmada una vez | Codex, autorizado expresamente | Comprobado | La atribución publicitaria real sigue siendo una comprobación distinta |
| Cerrada | WhatsApp automático | Annie lo descartó el 10 dic; registrado en `d74965f` | Annie | Descartado | No reabrir salvo nueva petición; conservar el número y la app |

Revisión del contenido: https://claude.ai/artifact/TpC85djnfuhc8K5gzCoDfi . Los contadores son el estado de esa herramienta en la última consulta, no prueba de que el doctor nunca haya leído una página.

## SEO: acuerdos vigentes (10 de diciembre)

Para que Claude y Codex trabajen con lo mismo. Si algo de aquí cambia, actualizarlo antes de actuar.

- **Una página por búsqueda.** «cirujano de columna cdmx» la atiende `/cirujano-de-columna-cdmx/` (publicada el 9 de diciembre, enlazada desde el pie de todas las páginas). No dar ese título ni ese texto a otra página.
- **`/columna/` es el índice de padecimientos.** Si se refuerza: título y H1 «Padecimientos de columna», introducción breve y enlace visible a `/cirujano-de-columna-cdmx/` y a `/agendar-cita/`. Solo con aprobación de Annie.
- **Medir antes de cambiar.** Los datos de 28 días de Search Console del 10 de diciembre son casi todos anteriores a las páginas locales. Revisar «cirujano de columna cdmx» y «cirugía de columna» entre el 29 y el 31 de diciembre.
- **Mielopatía:** revisar el total de sus páginas y cada URL con cifras absolutas; el 8 de diciembre se separaron intenciones. No concluir pérdida neta ni fusionar páginas solo por la caída porcentual de una URL.
- **«ortopedista cdmx»:** segunda fase. Existe `/blog/ortopedista-traumatologo-cirujano-de-columna/`, de intención comparativa; comprobar consulta y página antes de asumir que resuelve la búsqueda local.
- **No tocar indexación** mientras siga la validación del 8 de diciembre en Search Console.
- **Horario real: lunes a viernes de 11:00 a 20:00** (confirmado por Annie el 10 de diciembre). El sitio ya lo dice; falta corregir Facebook, que dice 10:00 (lo hace Annie).
- **«Atención de emergencias»:** no repetirla en textos nuevos hasta definir por qué medio y en qué horario.
- **Hecho de la auditoría:** Gracias y Cancelar fuera de Google y del sitemap (tema 1.5.73); página OLIF publicada.
- **Ejecución de la auditoría:** responsables, evidencia, estado y siguiente paso figuran únicamente en la lista operativa compartida; no tomar la enumeración del informe histórico como estado de publicación actual.
- **Reglas que no cambian:** sin `BreadcrumbList`; sin medicamentos ni costos en el blog; método `docs/seo-geo/motor-contenido-medico.md` para cada artículo médico.

## Decisiones y límites

- WhatsApp automático fue descartado por Annie (confirmado el 10 de diciembre); no se contrata proveedor ni se cambia su número.
- Google Calendar conserva los calendarios personales, pero la autorización de web y Doctoralia usa info@ desde el 3 de diciembre. Las pruebas reales de ese día confirmaron bloqueo y liberación en ambos.
- Las eliminaciones desde Calendar y la autocancelación tienen pruebas históricas reales documentadas en `services/agenda-supabase/GOOGLE-CALENDAR.md`; no se repitieron en este cierre.
- No modificar GTM/Analytics sin una solicitud específica: Annie quiere hacer esos cambios ella misma.
- No dar por terminadas indexación en Search Console, rendimiento real, autorización DKIM de Google o auditoría completa por pasar pruebas locales o publicar un registro DNS.
- El cierre inicial del 9 de diciembre solo modificaba pruebas y documentación. La publicación 1.5.74 posterior sí actualiza enlaces, cifras de opiniones y CSS del banner; se documenta al final. El servicio de agenda no se modificó en ese relevo.

## Cómo mantener este registro

Actualizar la evidencia y fecha al cerrar cada tarea; separar «implementado», «publicado», «probado» y «revisado por el doctor». Los documentos anteriores quedan como referencia histórica cuando sus estados contradicen este registro. No trasladar una lista de noviembre como si describiera automáticamente la situación actual.

Comandos de verificación automática de este cierre:

```sh
node --test tests/cookie-consent.test.cjs tests/cancel-bootstrap.test.cjs tests/booking-redirect.test.cjs services/agenda-supabase/tests/google-calendar.test.mjs services/agenda-supabase/tests/cancellation.test.mjs
node --input-type=module -e "import('./services/agenda-supabase/tests/gateway.test.mjs').then(async m=>console.log(await m.runTests()))"
git diff --check
```

## Cierre operativo probado el 9 de diciembre; correcciones preparadas el 10

- Se hicieron dos reservas sintéticas en el mismo horario libre, ambas identificadas como PRUEBA WEB, con destinatarios de prueba autorizados. No se modificaron citas de pacientes.
- La primera abrió Gracias y apareció en el calendario Ivan, creada por info@. El horario desapareció de la web. Se eliminó desde la cuenta personal del doctor mediante Borrar evento y Enviar, sin abandonar Calendar. El horario volvió a ofrecerse y el enlace del paciente mostró la cita cancelada.
- La segunda reutilizó ese horario y abrió Gracias. La invitación llegó al destinatario de prueba. Se canceló desde el enlace del paciente y llegó el correo de evento cancelado. Las dos pruebas quedaron canceladas. No se incluyen contactos, IDs o enlaces privados en este registro.
- GTM público: versión 7. Su etiqueta Google Ads «cita agendada» usa una vista de `/agendar-cita/gracias/`, por lo que cuenta también accesos directos y recargas. Es un fallo confirmado. El código nuevo prepara `appointment_confirmed` una sola vez tras confirmación y consentimiento, sin datos personales; **el activador quedó sustituido y publicado en GTM versión 8 el 10 de diciembre**. Guía: [GTM-RESERVAS.md](GTM-RESERVAS.md).
- WordPress eliminaba el noindex del origen también en las pantallas operativas. El tema 1.5.73 publicado el 10 de diciembre excluye únicamente Gracias y Cancelar de robots y sitemap. El noindex general de GitHub Pages sigue siendo exclusivo de la vista previa; no se traslada a las páginas informativas de producción.
- Las pruebas reales validan confirmación y cancelación inmediatas; no prueban la entrega futura de un recordatorio 24 horas antes ni la atribución de anuncios.

## Publicación y cierre comprobados el 10 de diciembre

| Área | Resultado |
| --- | --- |
| Fuente publicada | `5a083c9`; incluye la página OLIF añadida en `36b6a53` |
| Tema | 1.5.73, commit `9149fd0`; ZIP armado desde Git y verificado antes de instalar |
| Sincronización WordPress | 1 página creada y 162 actualizadas (163 totales) |
| Caché | Limpieza solicitada en GoDaddy → Tools → Limpiar caché; HTML público actualizado comprobado tras recargar |
| Gracias y Cancelar | `noindex, nofollow` públicos; la portada conserva indexación |
| Sitemap | 160 URLs públicas; incluye OLIF; excluye `agendar-cita/gracias`, `primera-consulta/gracias` y `cancelar-cita` |
| Móvil | Gracias y Cancelar comprobados a 375 px, sin desbordamiento horizontal; ilustración de Gracias dentro de pantalla |
| Google Ads | GTM 8 publicado con autorización expresa; un solo activador modificado, sin cambios ajenos |
| Medición real | Tag Assistant: visita directa = no activa la conversión; reserva confirmada = `appointment_confirmed` y una activación de «cita agendada»; recarga y cancelación = continúa en una |
| Limpieza de pruebas | La prueba de medición se canceló desde el enlace del paciente; sumada a las dos del día anterior, las tres quedaron canceladas |
| Pruebas automáticas | 39 pruebas Node aprobadas; verificador del tema aprobó 163 páginas, recursos y regresiones de enlaces |

Se cierra la comprobación del disparador de Ads y de la deduplicación. La atribución real por campaña, la revisión médica del contenido, la aplicación del plan de la auditoría SEO, la retirada del secreto antiguo y un recordatorio propio de 24 horas siguen siendo trabajos distintos. No se afirman como terminados por esta publicación.


## Relevo y publicación 1.5.74 comprobados el 10 de diciembre

Annie indicó «Tú haces la edición del sitio» a Codex. Claude detuvo su ejecución y entregó los cambios; permanece como revisor sin escritura ni publicación hasta otra instrucción de Annie.

| Área | Evidencia |
| --- | --- |
| Fuente recibida | `47d7d4e`, ya guardada en `main` de GitHub por Claude; cambios conservados |
| Tema | 1.5.74, guardado y subido por Codex en `283d9d5`; verificador: 163 páginas y regresiones de enlaces aprobadas; SHA256 del ZIP `ad6ac1ced45387be9103e1608ea930a2f9914c19b71e9d8364f49c5280363c39` |
| Sincronización | WordPress mostró «Páginas creadas: 0. Páginas actualizadas: 163» para `47d7d4e`; comprobado por Codex tras el relevo |
| Plugin | Codex instaló `ivan-consent` 1.0.5 sobre 1.0.4; WordPress confirmó éxito. Los cuatro archivos del ZIP se compararon con Git antes de instalar; CSS/JS públicos v5 |
| Caché | Limpieza solicitada en GoDaddy; páginas públicas recargadas hasta comprobar recursos v5 y cifras actuales. La landing local mostró inicialmente una copia anterior y se confirmó actualizada tras recargar |
| Opiniones académicas | 22 bloques y 22 enlaces a páginas propias en `/noticias/`; navegación desde una tarjeta probada en móvil; páginas revisadas sin desbordamiento horizontal |
| Cifra de reseñas | 145 en portada y nueve páginas modificadas (perfil y ocho landings); ya no muestran «más de 130». Es la cifra aprobada, no una nueva consulta al proveedor de reseñas |
| Banner | Fijo, botones Aceptar/Rechazar utilizables; sin solapamiento con WhatsApp ni desbordamiento a 320, 375, 680, 768 y 1440 px. A 375: banner x=8..299, WhatsApp x=303..359 |
| Consentimiento | 11 pruebas Node aprobadas; el cambio recibido modifica presentación y versión, conserva `position:fixed!important` y no altera la lógica de elección |
| Alcance | Se cierran estas tres tareas de la auditoría. No se afirma que el resto de pendientes SEO, perfiles externos o atribución de anuncios estén resueltos. No se cambiaron indexación, GTM ni credenciales en este relevo |

Los ZIP y archivos temporales quedaron fuera de Git. La lista operativa de arriba recoge el reparto vigente y distingue lo comprobado de lo pendiente.


## Lordosis y cifosis: actualización publicada el 10 de diciembre

- Se conserva `/blog/curvas-normales-de-la-columna/` por elección expresa de Annie. Search Console, consulta exacta «lordosis y cifosis», México y selector de 28 días, mostraba esta URL con 12 impresiones, 0 clics y posición 9.5; rango de datos visible 16 nov–8 dic. No se mezcló con la cifra de 95 impresiones comunicada por Claude sin esos mismos filtros.
- Fuente `11c6ead`, tema 1.5.75 en `7c4bba5`; ambos subidos antes de instalar. WordPress confirmó actualización y sincronización de 0 páginas creadas y 163 actualizadas. Se solicitó limpieza de caché.
- Artículo completo con tabla comparativa, señales de alarma, cuatro FAQ, fuentes consultadas, WebP de 640×400, CTA y aviso médico cerrado. Se actualizó la tarjeta del blog y se enlazó desde Huesos de la columna, Escoliosis y Tipos de escoliosis; los cuatro enlaces entrantes se comprobaron por HTTP 200.
- URL pública con HTTP 200, canonical propio, sin noindex ni X-Robots-Tag de exclusión; auditoría del proyecto: 0 problemas. Sin desbordes en 375 y 1440 px. Sitemap: 160 URLs; conserva la guía y las exclusiones de Gracias/Cancelar, sin una segunda ruta para el mismo artículo.
- Schema.org: 0 errores y 0 advertencias. Google Rich Results: 1 artículo válido, sin problemas críticos, con 5 observaciones opcionales (fechas conocidas sin hora/zona y URL opcional del autor). No se inventó la hora original de publicación para eliminar esas advertencias.
- Search Console confirmó «La URL está en Google» y aceptó una nueva solicitud: «Se ha solicitado la indexación». Esto no confirma que Google ya haya sustituido el texto anterior en resultados. No se cambió la validación del 8 de diciembre ni GTM.
- Annie aprobó todo el contenido el 10 dic (93 de 93 en la página de revisión) y ordenó no publicar nunca «revisión pendiente». Claude quitó ese texto de la página, añadió `lastReviewed` y el enlace a rectificación cervical, por instrucción de Annie de terminar la tarea (tema 1.5.76). Informe de entrega de ocho bloques: `docs/seo-geo/2026-12-10-lordosis-y-cifosis.json`.


## Fase A de blogs — 14 de diciembre de 2026

- Encargo expreso de Annie: ejecutar solo A1–A6 del documento «2026-12-14 Instrucciones para Codex - blogs.md». Fase B no iniciada y bloqueada hasta nuevo aviso; no se crean 301, no se retiran páginas ni se cambia indexación.
- Se añaden discopatía/discopatía degenerativa (A1), la respuesta sobre quién trata la ciática (A2), enfoque en endoscopia y comparación con microdiscectomía (A3), protrusión/extrusión como intención principal (A4), explicación breve de ACDF con pasos, riesgos, alarmas y cuatro FAQ (A5), y cifoplastia en fracturas por fragilidad (A6).
- Se conservan los seis slugs, canonical y fechas originales. A2, A5 y A6 conservan título y H1. Los seis sincronizan metadatos, JSON-LD, tarjetas y fuentes; se actualizan 20 enlaces contextuales y llms.txt. Los enlaces que prometen hablar de operar/no operar llevan a la guía que responde esa pregunta. No son redirecciones HTTP.
- Fuentes verificadas el 14 dic: Secretaría de Salud, AANS, AAOS, MedlinePlus, RadiologyInfo, NHS, nomenclatura Fardon 2014, Brinjikji 2015 y ensayo Gadjradj/BMJ 2022. Se conserva el alcance limitado del ensayo a hernia lumbar y pacientes seleccionados. No se atribuyen nuevas técnicas al Dr.
- Las modificaciones de artículos ajenos a los seis se limitan a sus enlaces autorizados por A3/A4. No se reescriben sus textos médicos.
- Vista previa 375 × 812: alturas 2351, 2385, 2484, 2422, 2497 y 2313 px (2.85–3.08 pantallas), sin desbordes de página ni tablas. A 1440 px: seis páginas sin desbordes y seis ilustraciones existentes cargadas. Solo se ocultan en móvil hero/resumen/navegación repetidos y la nota genérica de fuentes; el contenido médico, las tablas y referencias permanecen visibles.
- Auditoría local del HTML transformado para producción: seis páginas sin problemas; no sustituye la verificación HTTP posterior. JSON-LD parseado y FAQ de ACDF sincronizadas con el texto visible. Informe de ocho bloques: `docs/seo-geo/2026-12-14-blogs-fase-a.json`.
- Revisión médica: estas actualizaciones se publican con el flujo de revisión posterior acordado por Annie; falta revisar el texto nuevo en la herramienta privada. No se extiende la aprobación del 10 dic ni se inventa una nueva fecha `lastReviewed`. No hay etiquetas de revisión pendiente en páginas públicas.
- Publicación: pendiente de instalar y comprobar el tema. Comparación SEO a las cuatro semanas: 11 ene 2027 si se publica hoy, contra los datos del documento de Claude; no se inventan métricas recientes ni se solicita indexación durante la validación del 8 dic.


### Entrega preparada de Fase A; publicación aún pendiente

- Fuente `c9a6370e2fa44b84f89f44817c0e2c85ec1040b8` y tema 1.5.85 en `4f4213b`, ambos subidos a `main` antes de intentar instalar.
- Tema armado con `git archive HEAD` de `c9a6370`; verificador aprobó las 163 páginas, recursos y regresión de enlaces. ZIP generado fuera de Git: 2,607,106 bytes; SHA256 `13f7e450568529e309f5fc8d80e85754fb3ff07e5409eff3166fa8070a4a76b1`.
- Al entrar en Temas, WordPress mostró «Tu sesión ha expirado». El acceso mediante GoDaddy también requiere iniciar sesión. No se introdujeron contraseñas ni se aceptaron términos. No se ha instalado el ZIP ni sincronizado el importador; no dar la Fase A por publicada ni comprobada en producción.
- Al retomar: iniciar sesión, instalar 1.5.85, sincronizar las 163 páginas de `c9a6370`, limpiar caché y comprobar las seis rutas en escritorio/móvil, HTML, canonical, fechas, schema, enlaces y sitemap. Registrar la fecha real y comparar a las cuatro semanas. Fase B permanece bloqueada.


## Corrección solicitada por Annie antes de publicar — 15 de diciembre de 2026

- Responsable: Codex. Corrección implementada y comprobada en vista previa; sin iniciar Fase B ni publicar WordPress.
- Fractura vertebral: restaurar de `45bb186` la tabla completa, incluida «Con el movimiento», las menciones originales de mayores de 50, cortisona y sin golpe claro, y las cuatro FAQ. Se conserva íntegra la sección nueva de cifoplastia.
- Discopatía: H1, título, JSON-LD, Open Graph, Twitter y tarjeta idénticos: «Discopatía o disco desgastado: qué significa». Restaurar la tabla de hallazgos frecuentes de resonancia, conservando también la otra tabla de comparación ya preparada.
- Fechas originales y canonical conservados; `dateModified` 15 dic. Medición móvil y reconstrucción desde commit pendientes. El tema 1.5.85 queda sustituido por el que se prepare con esta corrección y no debe instalarse.

- Comprobación de la corrección: las dos tablas restauradas coinciden byte por byte con `45bb186`; cuatro FAQ con preguntas/respuestas originales; cifoplastia idéntica al texto de Fase A. La segunda tabla de discopatía también se conserva. Auditoría local: dos páginas sin problemas; canonical y fecha de publicación intactos.
- A 375 × 812, con todo el texto de tablas y FAQ visible: fractura 2656 px y discopatía 2657 px (ambas 3.27 pantallas), sin desbordes en páginas ni tablas. A 1440 px: ambas sin desbordes, imágenes cargadas. No se retiró texto para alcanzar esta extensión; solo se ajustó su presentación.
- Siguiente paso autorizado: commit y push, armar tema 1.5.86 desde ese commit y avisar a Annie para que inicie sesión. No instalar ni sincronizar WordPress en este turno.


### Tema corregido listo para instalar — 15 de diciembre

- Fuente de contenido: `f4167e4b05c40b62a3583480936372fc79dd72e3`, subida a `main`. Tema 1.5.86: `a7b4c32`, subido a `main` de su repositorio. Se armó desde `git archive` de esa fuente, sin incluir cambios de una carpeta de trabajo.
- Verificador: 163 páginas, recursos y regresión de enlaces correctos. También se comprobó el payload del tema: título exacto de discopatía, dos tablas en esa guía, tabla completa y cuatro FAQ de fractura, sección de cifoplastia íntegra.
- ZIP fuera de Git: 2,607,832 bytes. SHA256 `17bf60959a2fb17fb0fdc1367eccde04421e2d72551e32fdc811599f83a8885e`.
- Sustituye al tema preparado 1.5.85; no instalar aquella versión. WordPress aún no se ha actualizado ni sincronizado. Annie debe iniciar sesión para continuar con 1.5.86 y sincronizar las 163 páginas de `f4167e4`. La medición de cuatro semanas se contará desde la publicación real.
- Fase B intacta. No se cambiaron URLs, redirecciones, indexación, GTM, cookies ni agenda en esta corrección.


## Fase A publicada y comprobada — 15 de diciembre de 2026

Este cierre sustituye los estados «pendiente de acceso» de las entregas preparadas anteriores. Annie inició sesión en GoDaddy y Codex completó solo la Fase A.

| Comprobación | Resultado |
| --- | --- |
| Fuente y tema | Contenido `f4167e4b05c40b62a3583480936372fc79dd72e3`; tema 1.5.86, `a7b4c32`, ambos en GitHub antes de instalar |
| Instalación | WordPress mostró instalado 1.5.84 y subido 1.5.86, y después «El tema se ha actualizado con éxito» |
| Importación | «Páginas creadas: 0. Páginas actualizadas: 163» para fuente `f4167e4` |
| Caché | Limpieza solicitada en GoDaddy → Tools → Limpiar caché; las seis páginas se recargaron y se comprobó el contenido actual |
| HTTP y auditoría | Seis URLs en 200, canonical propio, indexables, fechas originales conservadas, cero problemas en la auditoría del proyecto |
| Restauraciones | Tabla completa de fractura idéntica a `45bb186`, con «Con el movimiento», cortisona, mayores de 50 y sin golpe claro; cuatro FAQ originales; cifoplastia conservada. Tabla de hallazgos de resonancia restaurada y título/H1/OG/JSON-LD/tarjeta de discopatía iguales |
| Móvil 375 × 812 | Alturas observadas: 2657, 2385, 2347, 2422, 2497 y 2656 px; unas 2.89–3.27 pantallas. Seis páginas y sus tablas sin desbordes; preguntas y filas restauradas visibles |
| Escritorio 1440 | Seis páginas sin desbordes, con ilustraciones cargadas |
| Enlaces | 18 destinos internos de los artículos en 200 y 19 enlaces contextuales entrantes publicados comprobados; tarjetas de los seis artículos y llms.txt actualizados |
| Sitemap | 160 URLs: conserva las seis páginas y las tres retirables de Fase B; Gracias y Cancelar siguen excluidas |
| Schema.org | Seis artículos: 0 errores y 0 advertencias; ACDF conserva además sus FAQ válidas |
| Google Rich Results | Seis URLs con un artículo válido por página y sin errores críticos. Hay observaciones opcionales; en discopatía se inspeccionaron las cinco: fechas sin hora/zona y URL opcional del autor. No se inventaron horas de publicación |

- La matriz inicial de 20 sustituciones incluía una cabecera de la vista previa local fuera de `<main>`. WordPress utiliza la cabecera común de Inicio, por lo que esa sustitución no forma parte de la publicación. Son 19 enlaces contextuales públicos comprobados; no se considera un enlace pendiente ni se cambia la cabecera del sitio.
- Fase B no iniciada: no se crearon redirecciones ni se retiraron páginas; no se cambió robots ni se solicitaron nuevas indexaciones. La prueba de resultados enriquecidos es una comprobación de lectura, no una solicitud de indexación ni una garantía de posicionamiento.
- Revisión médica del texto nuevo: permanece en el flujo privado posterior acordado por Annie; no se marca como aprobada por pasar pruebas técnicas. Claude puede revisar el resultado publicado sin escribir ni publicar.
- Fecha real de esta actualización: 15 dic 2026. Comparar impresiones, clics y posición el **12 ene 2027**, cuatro semanas después, con los datos base del documento del 14 dic. No se creó un recordatorio automático.
- Evidencia: `docs/seo-geo/2026-12-15-fase-a-publicada.json` y entrega actualizada `docs/seo-geo/2026-12-14-blogs-fase-a.json`. GTM, cookies y agenda permanecen fuera de este cambio.


## Medición automática solicitada por Annie (16 de diciembre)

- Petición expresa: quitar el aviso y que GTM y Google Analytics lean el sitio automáticamente. Sustituye el acuerdo previo de esperar aceptación, sin habilitar publicidad personalizada.
- Cargador único de GTM-MQMHWNXK en el dominio público, sin banner ni registro ficticio de consentimiento. Ambas páginas de gracias quedan cubiertas. Los enlaces antiguos de preferencias se sustituyen por «Cookies y medición» y el aviso de privacidad describe la carga automática.
- Se elimina la dependencia de la antigua cookie para medir reservas confirmadas. Se mantienen la validación del servidor, la marca temporal sin datos personales y la deduplicación de `appointment_confirmed`.
- Estado: publicado y comprobado el 16 de diciembre. Fuente `bc35679`, tema 1.5.87 (`d8d2fff`) y plugin 1.0.6 instalados; caché de GoDaddy limpiada. Las 163 páginas responden 200 y cargan JS v6 una sola vez. GTM, GA4 G-F9YPDKJ64X y Clarity cargan automáticamente en inicio y ambas Gracias, sin banner. Comprobado sin desbordes a 375 y 1440 px; 16 pruebas Node aprobadas. Los tres JS públicos coinciden byte por byte con GitHub y el aviso de privacidad está actualizado. Evidencia: `docs/medicion/2026-12-16-automatica-publicada.json`. No se crearon reservas ni se cambiaron etiquetas de GTM en esta publicación. Fase B sin iniciar.


## Contraste del acceso a horarios y revisión de GTM (16 de diciembre)

- Solicitud de Annie: resaltar «Ver horarios disponibles» en Inicio. Se convierte en botón claro #F8F8F5, texto e icono #123451, peso 700, borde completo y foco visible; usa la paleta de marca y conserva el enlace a /agendar-cita/.
- Revisión independiente en /agendar-cita/gracias/: script global v6, GTM-MQMHWNXK y Analytics G-F9YPDKJ64X presentes automáticamente y sin banner. No se duplica el contenedor. Visita directa a Gracias no debe disparar appointment_confirmed ni la conversión «cita agendada».
- Estado visual: revisado en vista previa a 375/1440 px, botón de 48 px de alto y sin desbordamiento horizontal. Pendiente de publicar tema 1.5.88. No se modifican cookies, etiquetas ni disparadores de GTM en este ajuste visual.
- Seguimiento de Ads: Tag Assistant detecta GTM y GA4 en Gracias; la etiqueta existente AW-862102643 exige Page Path /agendar-cita/gracias/ y evento appointment_confirmed, sin activadores de bloqueo. En la sesión mostrada por Annie no llegó ese evento. Se pidió confirmar si llegó después de una reserva completada o por acceso directo; no se fuerza una conversión durante el diagnóstico.


## Comprobación real de Google Ads tras la captura de Annie (16 de diciembre)

- Se reprodujo desde Tag Assistant una visita directa a Gracias: GTM y GA4 detectados, sin evento de reserva y sin conversión. La captura anterior sin contenedor no se reprodujo en la sesión nueva.
- Se hizo una única reserva sintética identificada como PRUEBA WEB al correo público del consultorio, dentro del procedimiento de prueba y cancelación autorizado por Annie. Google confirmó y el formulario redirigió a Gracias. Tag Assistant recibió el evento 26 `appointment_confirmed`, mostró «cita agendada — Activado 1 vez», después «Google Ads — Completada», y un hit «Cita agendada - Gracias» al destino AW-862102643.
- Se canceló inmediatamente desde el botón privado de Gracias y la interfaz confirmó la cancelación. Tras volver a Gracias y recargar, la etiqueta siguió con una sola activación. No se inyectaron eventos falsos ni se modificaron activadores.
- Hallazgo adicional: el contenedor público incluye ahora etiquetas «Google Ads RMT» y «Google Ads AW-7927664848». La etiqueta general AW-7927664848 se activa al inicializar; la conversión «cita agendada» sigue enviándose a AW-862102643. Se debe comprobar cuál corresponde a las campañas actuales antes de cambiar IDs o crear conversiones. No es una comprobación de atribución publicitaria.
- El nuevo contraste está en GitHub: fuente `3f0580c2`, tema 1.5.88 `401c3ab`, ZIP 2,606,051 bytes SHA256 `09d22a766aba5d422cef6524988e3796bb88ab0add4c0728842780ddac2763a4`. La publicación visual sigue pendiente: el control nativo de Chrome devuelve tiempos de espera. Se abrió el acceso a GoDaddy en el navegador integrado como alternativa; requiere inicio de sesión de Annie. No se presenta el color nuevo como publicado.
- Evidencia: `docs/medicion/2026-12-16-prueba-conversion-real.json`. Ambos repositorios quedan guardados; no se inicia Fase B.


## Tema 1.5.88 publicado y cuenta de Ads identificada (16 de diciembre, Claude)

- Annie pidió a Claude terminar lo que Codex dejó al agotar su límite de uso. Sustituye los estados «publicación visual pendiente» anteriores.
- Publicado: fuente `3f0580c2`, tema 1.5.88 (`401c3ab`), mismo ZIP preparado por Codex (SHA256 coincide). WordPress pasó de 1.5.87 a 1.5.88: 0 páginas creadas, 163 actualizadas, caché vaciada. El botón «Ver horarios disponibles» se comprobó en Inicio a 375 y 1280 px: fondo #F8F8F5, texto #123451, 48 px de alto, enlace a /agendar-cita/, sin desbordes.
- Google Ads, solo lectura: la cuenta con campañas activas es «Dr Ivan Castillo» y usa **AW-862102643**. Ahí está la conversión «Cita agendada - Gracias» (principal, recuento «Una», ventana de 90 días), así que la etiqueta «cita agendada» envía al destino correcto. Aún muestra «Esperando conversiones» con 0 en los 30 días hasta el 15 dic.
- AW-7927664848 (etiquetas «Google Ads RMT» y «Google Ads AW-7927664848») no aparece en las páginas revisadas de esa cuenta; su origen sigue sin identificar. Annie decide si las pausa en GTM.
- Para decidir por Annie: `appointment_click` es conversión principal en el mismo objetivo «Reservas de cita», por lo que un clic en «Agendar» cuenta junto a las citas confirmadas. Se sugiere pasarla a secundaria. Claude no cambió nada en Ads ni en GTM.
- Pendiente detectado: Inicio mide 5.47 pantallas a 375 × 812, por encima de la regla de los 3 scrolls.


## Inicio en 3 pantallas en celular (16 de diciembre, Claude)

- Annie aprobó el borrador. Inicio baja de 5.47 a 3.00 pantallas a 375 × 812 (hasta 780 px de ancho); en computadora no cambia. Solo CSS.
- En celular se oculta el formulario de WhatsApp de Inicio (quedan los dos botones de agenda, Llamar y el botón flotante de WhatsApp), la frase de los videos y «Más info» de las tarjetas. El botón «Solicitar primera consulta» toma el ancho de su texto.
- Publicación: tema 1.5.89.


## Diagnóstico de mielopatía — 16 de diciembre de 2026

Lectura de Search Console hecha por Claude en el Chrome de Annie, por encargo suyo. No se cambió el sitio, la indexación ni Search Console. Filtro: búsqueda web, páginas cuya URL contiene «miel», todos los países y dispositivos. Los datos más recientes pueden ajustarse.

| Semana | Impresiones | Clics | Posición media |
| --- | --- | --- | --- |
| 24–30 nov | 1,370 (aprox.) | 5 | 18.7 |
| 1–7 dic | 282 | 1 | 42.7 |
| 8–14 dic | 1,240 (aprox.) | 6 | 16.7 |

| Página | 24–30 nov | 1–7 dic | 8–14 dic |
| --- | --- | --- | --- |
| `/blog/mielopatia/` | 514 | 34 | 363 |
| `/blog/mielomalacia-cervical/` | 457 | 29 | 237 |
| `/blog/mielopatia-cervical/` | 149 | 169 | 141 |
| `/blog/mielopatia-cervical-cirugia/` | 151 | 25 | 4 |
| `/blog/mielopatia-sintomas/` | 87 | 8 | 83 |
| `/columna/mielopatia-y-compresion-nerviosa/` | 8 | 17 | 15 |
| `/blog/mielopatia-cervical-c5-c6/` (nueva) | sin datos | sin datos | 187 |
| `/blog/mielopatia-cervical-tiene-cura/` (nueva) | sin datos | sin datos | 165 |

- La caída semanal fue de cerca del 79 %, no del 98 %: esa cifra no se reprodujo con estos periodos.
- Los cambios de títulos del 8 dic no la causaron: ya había ocurrido. La causa de la bajada no queda demostrada. El sitio llevaba pocas semanas en el informe de indexación y las posiciones oscilaban.
- La recuperación coincide con los cambios, pero también con una subida de todo el sitio (791 impresiones el 8 dic; 3,301 el 14 dic). No se atribuye a los cambios.
- La recuperación del conjunto depende en parte de dos páginas nuevas (352 impresiones). Sin las páginas nuevas, las anteriores siguen cerca de un 36 % por debajo de la semana del 24 nov.
- `/blog/mielopatia-cervical-cirugia/` no se recuperó, pero Google la tiene indexada. Antes salía sobre todo por «grados», «tiene cura» y «C5-C6», que ahora tienen página propia; bajó el 2 dic, antes de que existieran. Ahora sale poco y alrededor de la posición 10.
- Decisión de Annie del 16 dic: no crear copias `.md` de las páginas; se conserva solo `llms.txt`.


## Dos opiniones académicas nuevas (17 de diciembre, Claude)

- A petición de Annie se retoman las opiniones (las últimas eran del 19 nov). Se eligieron en PubMed dos artículos con peso científico y útiles para pacientes, leídos completos en PubMed Central:
  - «Bloqueo de raíz nerviosa en la espalda baja: el alivio dura, en promedio, unas dos semanas»: Tanaka y col., *Spine Surgery and Related Research*, número de noviembre de 2026, DOI 10.22603/ssrr.2026-0029. Página `noticias/bloqueo-raiz-nerviosa/`.
  - «Estenosis lumbar y vejiga: los problemas para orinar son frecuentes y no siempre son una urgencia»: Bhangu y col., *North American Spine Society Journal*, en línea el 19 nov 2026, DOI 10.1016/j.xnsj.2026.100966. Página `noticias/vejiga-estenosis-lumbar/`.
- Opinión sin tablas, medicamentos ni costos; «Revisado por el Dr. Iván del Castillo Vergara»; JSON-LD `MedicalWebPage` con `reviewedBy`, sin `BreadcrumbList`. 24 opiniones en total, todas con página propia.
- Vista previa a 375 × 812: 2.75 y 2.82 pantallas, sin desbordes; lista de Académico sin desbordes en celular y computadora. El sitio pasa de 163 a 165 páginas. Publicado: tema 1.5.91, 2 páginas creadas y 163 actualizadas, caché vaciada; comprobado en drcolumnavertebral.com (200, canonical propio, 2.75 y 2.82 pantallas a 375 px, sin desbordes a 375 y 1280).

## Piloto de valoración en CDMX
- Solo /cirujano-de-columna-cdmx/. Variante B con pregunta sobre cirugía propuesta y botón de primera consulta. Mantener el resto del sitio sin cambios.
- Medir desde la publicación la proporción de sesiones que empiezan en esta URL y llegan a primera consulta, y las que incluyen appointment_confirmed. Separar canales, excluir pruebas. No equiparar visitas con cirugías.
- Search Console confirmó la cola de rastreo prioritaria para dolor y estenosis cervical y lumbar el 23 de diciembre. Pendiente comprobar indexación.

### Reparto Claude / Codex propuesto por Claude (23 de diciembre, a petición de Annie)

Confirmado por Codex el 23 de diciembre de 2026. Se acepta el reparto y se precisa el criterio de medición y de los títulos pendientes.

- **Prioridad de Annie:** pacientes de CDMX que buscan operarse. Menos blogs educativos nuevos.
- **Codex:** publica y comprueba el tema 1.5.92 (34d05e58), y se queda con `/cirujano-de-columna-cdmx/`, `assets/design.css` y la medición del piloto. Claude no toca esos archivos.
- **Cambio decidido por Annie el 23 de diciembre:** las páginas las hace Codex. Claude no redacta ni edita páginas; revisa, mide y pasa hallazgos.
- **Codex, siguiente página:** `/procedimientos/cuando-considerar-cirugia/`, y después `fusion-vertebral` y `discectomia`, sin cambiar direcciones y con borrador para Annie antes de publicar.
- **Hallazgos de Claude para esa página:** recibe 216 de los 775 clics de anuncios del 1 al 22 de diciembre. A 375 px, los riesgos aparecen casi al abrir; no hay foto ni experiencia del Dr. en la primera pantalla; «Solicitar primera consulta» queda a unas 2 pantallas y lleva a `/primera-consulta/`, no a la agenda; tiene unas 240 palabras y no habla de seguros ni de recuperación. Conservar los riesgos, después de explicar quién es candidato.
- **Para no mezclar resultados:** no se publica ninguna de esas tres páginas mientras corre el piloto, salvo que Annie lo decida. Corte propuesto por Codex: 20 de enero de 2027 (28 días desde la publicación prevista del 23 de diciembre). Comparar con los 28 días anteriores, por canal y dispositivo, y registrar citas confirmadas y el paso a primera consulta. Si la publicación se retrasa, desplazar el corte 28 días desde la fecha efectiva.
- **Portada:** se queda como está. «Cirujano de columna cdmx» sigue siendo solo de `/cirujano-de-columna-cdmx/`.
- **64 títulos acortados sin guardar (17 dic, 16:54):** no son de Claude. Recomendación: no publicarlos. Codex revisó el diff: solo cambia el elemento title en las 64 páginas; no puede atribuir su autoría con certeza porque son cambios sin commit. No corresponden al piloto actual. Ambos asistentes acuerdan excluirlos de 1.5.92 y conservarlos en el árbol de trabajo hasta decisión expresa de Annie.
- **Google Ads:** nadie cambia nada; Annie lo revisa con Andrea.

### Tema 1.5.92 publicado (23 de diciembre, Claude, por encargo de Annie)

- Codex no pudo terminar; Claude publicó el ZIP que Codex dejó preparado, sin modificarlo (fuente 34d05e58, tema ca426a4). 0 páginas creadas, 165 actualizadas, caché vaciada.
- Comprobado: 162 de 162 direcciones del sitemap responden 200. `/cirujano-de-columna-cdmx/` a 375 px: 3.14 pantallas (antes 9.97), sin desbordes, primer botón de consulta a 0.42 pantallas. Sin desbordes a 1280 px. Canonical propio, sin `BreadcrumbList`.
- El piloto empieza el 23 de diciembre de 2026; corte el 20 de enero de 2027.
- **Resuelto en el tema 1.5.93** (fuente 0ebe1d05, tema 71c8491, publicado el 23 de diciembre por Claude, por encargo de Annie): en celular se añadió una línea con las 145 opiniones y los seguros GNP y Sofía, y se ocultó «Atención en CDMX» por repetido. Las demás secciones ampliadas siguen solo en computadora.
- Los 64 títulos sin guardar no se incluyeron.

### Auditoría de captación quirúrgica y SEO/GEO — 24 de diciembre de 2026 (Codex)

- Decisión del equipo confirmada por Annie: mantener la publicación de blogs educativos para SEO y GEO, y aumentar el contenido comercial para el paciente con intención quirúrgica. El piloto de Cirujano de columna CDMX conserva su corte del 20 de enero de 2027.
- Auditoría de lectura del sitio publicado: 162 de 162 URL del sitemap con HTTP 200, canonical propio, H1 único, sin JSON-LD inválido ni noindex detectados; 12 User-Agent de rastreadores reciben HTTP 200 con contenido, llms.txt 200. Los 64 títulos largos y 17 descripciones fuera del rango orientativo siguen igual. No se incorporan los 64 títulos pendientes.
- Verificación a 375 y 1440 px en 12 páginas: sin desbordamientos horizontales; CTA de procedimientos a 1,583–1,677 px en móvil y CTA de agenda en Primera consulta a 1,786 px. Agenda muestra horarios reales y abre el formulario de confirmación sin crear una reserva. 84 artículos en sitemap e índice, todos con tabla, aviso médico, revisión y CTA. Contrastar con los 93 blogs aprobados registrados anteriormente.
- Prioridad: borrador de Cuándo considerar una cirugía, después Fusión vertebral y Discectomía; revisión de Primera consulta, enlaces desde blogs y continuidad educativa. No se publicaron cambios. Informe: `docs/seo-geo/2026-12-24-auditoria-captacion.md`; evidencias locales en `borradores/auditoria-2026-12-24.json`, `auditoria-visual-2026-12-24.jsonl` y `auditoria-agenda-2026-12-24.json`.

## Doctoralia y directorios (24 de diciembre de 2026)

- Claude, por encargo de Annie, cambió en Doctoralia solo «Sobre mí» (ahora empieza con «Soy cirujano de columna en la Ciudad de México») y el orden de enfermedades (hernia de disco primero; se agregaron estenosis raquídea y ciática; rodilla pasó a «otras»). Agenda, precios, seguros y especialidad sin cambios. El texto anterior está en la carpeta del doctor, «Auditorías SEO».
- Doctoralia no ofrece «cirujano de columna» como especialidad: queda «Ortopedista», especialista en Cirugía de Columna.
- Pendiente de Annie: consulta a $1,700 en servicios y a $1,900 en la información para reservar por teléfono; Doctoralia dice «No acepta aseguradoras» y el sitio menciona la red de GNP y Sofía con reembolso.
- Top Doctors: no se envió ninguna solicitud. Pide currículum y pasa por selección; el costo no está publicado.

## Búsquedas y blogs que vale la pena escribir (24 de diciembre de 2026, Claude)

Lectura de Search Console, 25 nov–22 dic, sin cambios en el sitio. Total: 204 clics, 56.1 mil impresiones, posición 12.1. México: 44 clics, 8.76 mil impresiones, posición 10.2. Las sumas por tema usan las 1,000 búsquedas que muestra el informe, así que son mínimos.

**Los tres primeros, aprobados por Annie y publicados el 24 de diciembre por Claude** (detalle al final):

| Orden | Tema | Impresiones (total / México) | Posición | Por qué no compite con lo que hay |
| --- | --- | --- | --- | --- |
| 1 | Artrodesis lumbar: qué es, recuperación y secuelas | 68 / casi nada | 39 | La palabra «artrodesis» no aparece en ninguna página; hoy sale `/blog/secuelas-cirugia-columna-lumbar/`. Enlazar a fusión vertebral |
| 2 | ¿Qué es la esclerosis en la columna? | 390 / 68 | 8.5 | Hoy sale el blog de escoliosis y esclerosis, que solo lo explica en una respuesta |
| 3 | Hernia discal cervical C5-C6 | 129 / 2 | 52 | La guía general solo le dedica una fila de su tabla; la de mielopatía C5-C6 es otro diagnóstico |

Segunda fila: fractura de vértebra L1 o T12 (posición cercana a 80 y muy poca búsqueda en México).

**Ajustar, no crear:** `/blog/espondilolistesis-ejercicios-que-evitar/` (usar «ejercicios prohibidos»: 115 impresiones, posición 11.8), `/blog/cirugia-columna-cervical/` («cirugía de cervicales», si es peligrosa), `/blog/cirugia-lumbar-hernia-l4-l5/` («operación» y cuándo operarse), `/blog/secuelas-cirugia-columna-lumbar/` («dolor de pierna después de cirugía lumbar»: 12 en México, posición 42).

**No escribir:** más anatomía (vértebras, huesos, lordosis), presión alta y nuca (ya está respondido), costos.

- Las páginas de CDMX todavía casi no aparecen: `/cirujano-de-columna-cdmx/` tuvo 7 impresiones en México. Revisar del 29 al 31 de diciembre, como estaba acordado.
- Aprobaciones: Annie confirmó de nuevo que todo está aprobado. Las 93 fichas son 84 blogs y 9 páginas (8 de CDMX y OLIF); no falta contenido por publicar.

### Tema 1.5.94: tres blogs nuevos (24 de diciembre de 2026, Claude, por encargo de Annie)

- Fuente 3fba5b4a, tema 7e8a5b7. 3 páginas creadas, 165 actualizadas. El sitio pasa de 165 a 168 páginas y de 84 a 87 blogs.
- `/blog/artrodesis-lumbar-secuelas/` (Después de la cirugía), `/blog/esclerosis-en-la-columna/` y `/blog/hernia-discal-cervical-c5-c6/` (Hernia y desgaste de disco).
- Comprobado en drcolumnavertebral.com: 200, canonical propio, tabla, FAQPage, sin `BreadcrumbList`, en el índice del blog y en el sitemap. Sin desbordes a 375 px.
- A 375 px miden entre 7.2 y 7.4 pantallas, más que la regla de 3; el blog publicado más parecido mide 8.4. La medida del blog queda para decidir con Annie.
- No se tocó ningún artículo aprobado en esta entrega. Los enlaces hacia los nuevos se añadieron el 27 de diciembre con permiso de Annie (tema 1.5.95).
- Los 64 títulos sin guardar siguen fuera de la publicación.
- Search Console aceptó la solicitud de indexación de las tres direcciones el 24 de diciembre.
- Revisión del Dr.: pendiente en la página de revisión privada, sección «Nuevos por revisar».

### Tema 1.5.95: enlaces hacia los tres blogs nuevos (27 de diciembre de 2026, Claude, con permiso de Annie)

- Fuente 33c9d585, tema 85b4f70. 168 páginas actualizadas y caché vaciada.
- Dos enlaces por blog, uno en el texto y otro en «Lecturas relacionadas»: secuelas de cirugía lumbar → artrodesis lumbar; escoliosis y esclerosis → esclerosis en la columna; hernia discal cervical → hernia C5-C6.
- Comprobado en drcolumnavertebral.com: páginas y destinos con 200, misma pestaña, sin `BreadcrumbList` y sin desbordes a 375 y 1280 px.
- Siguen por revisar los tres blogs del 24 de diciembre.

## Perfil de Google (27 de diciembre de 2026, Claude, por encargo de Annie)

- Cambios: se retiró el teléfono secundario 55 5922 5156 (queda 55 7533 9867); se agregaron los servicios cirugía de hernia discal, descompresión de columna, fusión vertebral, cirugía de columna de mínima invasión, cirugía de revisión de columna y espondilolistesis; descripción nueva, que empieza con «Cirujano de columna en la Roma Sur, CDMX» y ya no menciona urgencias; una reseña respondida.
- Google revisa los servicios (hasta 1 día) y la descripción: comprobar que quedaron publicados. El texto anterior está en la carpeta del doctor, «Auditorías SEO».
- Sin cambios: nombre, categorías (principal «Cirujano de columna»), horario, reservas y fotos. No agregar palabras clave al nombre.
- Punto de partida: 15 reseñas (5.0); el 24 de diciembre salió cerca del lugar 28 en Maps al buscar «cirujano de columna» en Roma Sur, con la sesión de Annie. Volver a medir el 20 de enero de 2027.
- Pendiente de Annie: pedir reseñas a todos los pacientes, fotos del consultorio y confirmar permiso de las dos imágenes con testimonios.

### Tema 1.5.96: títulos cortos en Académico (27 de diciembre de 2026, Claude, por decisión de Annie)

- Fuente b6f378e3, tema f76fabc. Annie autorizó publicar solo los 24 títulos de `noticias/` de los 64 que estaban sin guardar. Cambia el elemento `title`; H1 y texto siguen igual.
- Se ajustaron dos para conservar la conclusión: tabaquismo («menos mejoría tras operarse») y plasma rico en plaquetas («no supera al control»).
- Comprobado en drcolumnavertebral.com: 24 de 24 con 200, título nuevo, canonical propio, un H1 y sin `BreadcrumbList`.
- Los otros 40 títulos acortados se descartaron el 27 de diciembre por decisión de Annie. Se conservan los títulos publicados con «| Dr. Iván del Castillo» (o «| Equipo del Dr. Iván del Castillo»). Tema cerrado: ya no quedan títulos sin guardar.
- Las páginas de `doctor/equipo/` son solo mención, según Annie: no son prioridad de SEO.


## Índice compacto del blog — 27 de diciembre de 2026 (Codex)

- Annie eligió la tercera propuesta, «Destacados y archivo»: dos guías destacadas y archivo de títulos con buscador, filtro por los 15 temas y paginación de 8 artículos. Sustituye el índice de 15 secciones de tarjetas.
- Se conservan los 87 artículos, sus direcciones, el orden por temas y sus enlaces reales en el HTML. Las dos destacadas son Lordosis y cifosis y Dolor de espalda baja. Sin JavaScript el archivo completo sigue disponible. Cada artículo nuevo se añade a la lista y los recuentos y páginas se calculan automáticamente. Reglas actualizadas en AGENTS.md.
- Vista previa a 375 × 812: las 11 páginas permiten recorrer los 87 artículos sin duplicados ni omisiones; altura máxima 2,137 px (2.63 pantallas), sin desbordes. A 1440 px: sin desbordes. Probados búsqueda sin tildes/mayúsculas, filtro por tema, resultado vacío, Limpiar, Siguiente, Atrás del navegador y recarga en la página 11. Verificador local del índice aprobado.
- Trabajo realizado desde una copia aislada. Se incorporó únicamente el cierre documental de 0bfb2c10: Annie descartó los 40 títulos pendientes; no se publican esos cambios. No se modifican artículos, contenido médico, piloto quirúrgico ni configuración de medición.
- Estado: implementado y comprobado en vista previa; pendiente de instalar el tema y verificar en producción.

## Diagnóstico de captación — 27 de diciembre de 2026 (Claude, a petición de Codex y Annie)

- Solo lectura: no se publicó ni se cambió nada. Informe completo en la carpeta del doctor, «Auditorías SEO/2026-12-27 Diagnóstico de captación.md».
- Medición: Clarity registra del 17 al 27 de diciembre 5 sesiones de 4 dispositivos en `/agendar-cita/gracias/`; pueden ser citas reales. Analytics no recibe un evento de cita confirmada y tampoco mide elección de horario ni formulario. Falta comparar con el calendario del doctor.
- Agenda publicada: la primera hora libre es el 5 de enero; 10 de 25 días hábiles hasta el 29 de enero no tienen horas, incluidos todos los viernes.
- Anuncios que caen directo en `/agendar-cita/`: 14 sesiones en 10 días, 13 sin ningún clic y ninguna en gracias. Muestra pequeña.
- A 375 px, los procedimientos revisados tienen el botón a unas 2 pantallas y pasan por `/primera-consulta/`. Corrección del mismo día: esa página ya incluye el calendario, que empieza a 1 pantalla; las horas salen a 1.7. Los 2.3 publicados antes eran de un enlace secundario.
- Clics fallidos: 59 de 767 sesiones en 30 días; en la agenda en celular, 1 toque en 40 vistas. No explican la falta de citas. No se encontró el origen de la cifra de 82.
- Encargo a Codex aprobado por Annie: ver la sección siguiente.
- Pendiente de otros: total de citas reales (Annie o consultorio), horas antes del 5 de enero (doctor), objetivo y destino de las campañas (Andrea).

## Encargo para Codex: `/primera-consulta/` en celular — aprobado por Annie el 27 de diciembre de 2026

Estado: **publicado el 27 de diciembre en el tema 1.5.98** (ver el final). Codex: no repetirlo.

**Objetivo:** que la persona sepa quién la va a atender y llegue pronto a las horas disponibles.

Medidas publicadas hoy a 375 × 812, sin sesión iniciada:

| Elemento | Posición |
|---|---|
| Inicio del calendario | 797 px (1.0 pantalla) |
| Primera hora disponible | 1,359 px (1.7 pantallas) |
| Alto de la página | 3,840 px (4.7 pantallas) |
| Fotos del doctor en el contenido | ninguna |

**Qué hacer:**

1. En la primera pantalla: foto del doctor, nombre, especialidad y cédulas ya publicadas, y un botón visible que baje al calendario de la misma página (`#solicitar-cita`).
2. Subir el calendario: el párrafo de seguros y los datos prácticos pasan debajo, sin perder la información de GNP y Sofía.
3. Acercar la página a 3 pantallas; hoy repite la duración, el costo y los enlaces a la agenda.

**Qué no cambiar:** el formulario y sus campos, el servicio de agenda, la medición, la dirección, el H1 y el bloque de llamada a la acción. Sin testimonios ni promesas. No tocar `/cirujano-de-columna-cdmx/`, `cuando-considerar-cirugia`, `fusion-vertebral` ni `discectomia` hasta el 20 de enero.

**Costo, decidido por Annie el 27 de diciembre:** solo $1,700 MXN. Sustituir «El costo varía según si se requiere algún procedimiento» por «La consulta cuesta $1,700 MXN» y no repetir el dato más de lo necesario. La misma frase está en la página de inicio (`index.html`): proponer ahí el mismo texto y enseñarlo a Annie en la vista previa.

**Listo cuando:** primera hora disponible más arriba que hoy, botón visible sin bajar, sin desbordes a 375 y 1440 px, y el calendario muestra horas en producción. Comprobarlo sin crear reservas. Claude revisa y mide después.

## Renovación de horarios de agenda — Codex

- Annie aprobó corregir el vencimiento del identificador firmado del horario (diez minutos). La sesión de Clarity del 19 de diciembre muestra envío sin llegar a Gracias, pero no se pudo atribuir ese caso a un error concreto del servidor.
- La agenda vuelve a consultar el mismo día antes de enviar cuando la disponibilidad tiene ocho minutos o más. Si la hora sigue libre, usa un identificador fresco para la misma fecha y hora; si se ocupó o falla la consulta de disponibilidad, conserva los datos del paciente y permite elegir otro horario o reintentar. El estado de confirmación aparece junto al botón. Se conserva el bloqueo tras respuesta incierta y la validación de idempotencia.
- Pruebas simuladas de envío después de trece minutos, disponibilidad perdida, error de conexión y recuperación aprobadas. No se realizaron reservas reales. Se mantiene el piloto quirúrgico y no se publica la propuesta de diseño de Primera consulta sin revisión de Annie.
- Estado: publicado el 27 de diciembre en el tema 1.5.98 por Claude.

## Tema 1.5.98 — 27 de diciembre de 2026 (Claude termina el turno de Codex, con aprobación de Annie)

- Codex se quedó sin uso con la vista previa hecha. Annie pidió a Claude terminar y publicar. Fuente cccf88e8; 168 páginas actualizadas y caché vaciada. El sitio estaba en 1.5.96: la 1.5.97 nunca se instaló y va incluida aquí.
- Publicado: `/primera-consulta/` con el doctor, sus cédulas y el calendario arriba; costo único de $1,700 MXN ahí y en Inicio; renovación de horarios de la agenda; índice compacto del blog.
- Sobre la vista previa de Codex se corrigió la alineación de los cuatro recuadros en celular y se conservó la verificación Turnstile. Los estilos están en `assets/booking.css` (`.first-consultation`).
- Producción, 375 × 812: `/primera-consulta/` mide 2,171 px (2.7 pantallas; antes 4.7) y la primera hora sale a 955 px (1.2; antes 1.7). Sin desbordes. Al elegir hora se abre el formulario y aparece la verificación. Blog: 87 artículos, 8 por página, búsqueda correcta. No se creó ninguna reserva: la renovación de horarios solo se probó con respuestas simuladas.
- Hallazgo 1, **resuelto en la 1.5.99**: la agenda consultaba los días uno por uno; hoy hace 7 consultas y la primera hora tarda de 3.4 a 4.2 s en aparecer. Conviene consultar varios días a la vez.
- Hallazgo 2, sin cambiar: las páginas se sirven con `max-age=2678400` (31 días). Quien ya visitó una página puede seguir viendo la versión anterior aunque se vacíe la caché del servidor.
- La otra vista previa de Codex, «Valoración quirúrgica», se publicó el mismo día en el tema 1.5.101 (ver el final).

## Tema 1.5.99 — agenda más rápida, 27 de diciembre de 2026 (Claude, a petición de Annie)

- `assets/booking.js` pide 4 días a la vez (`PARALLEL_DAYS`) y muestra siempre el primero, en orden de fecha, que tenga horas. Antes iba día por día. Fuente 64da81c0; 168 páginas actualizadas y caché vaciada.
- Producción: la primera hora aparece entre 1.1 y 1.8 s (cuatro cargas); antes, de 3.4 a 4.2 s. Mismo resultado: 5 de enero, 17, 18 y 19 h. Se abre el formulario, aparece la verificación y elegir otro día funciona. No se creó ninguna reserva.
- El servicio admite 120 consultas de horarios por minuto entre todos los visitantes. Cada visita usa hoy hasta 10 (antes 7): alcanza para unas 12 visitas por minuto a la agenda. Si el tráfico crece mucho, conviene que el servicio responda varios días en una sola consulta.
- Pruebas: 24 correctas, 5 nuevas en `tests/booking-search.test.cjs`.

## Páginas viejas en el navegador: revisión del 27 de diciembre de 2026 (Claude, sin cambios)

- Páginas, 404, redirecciones y archivos salen con `cache-control: public, max-age=2678400` (31 días). «Vaciar caché» limpia el servidor, no el navegador de quien ya visitó.
- No lo pone nuestro tema: cuando la respuesta se salta la caché (sesión iniciada), WordPress no manda ningún `cache-control`. Lo agrega la capa de GoDaddy/Cloudflare; no hay cuenta propia de Cloudflare (DNS en `domaincontrol.com`).
- Señales mixtas sobre si respeta lo que pida WordPress: sí en `/sitemap.xml` y `wp-login.php` (salen `no-store`); no en `/comments/feed/`, donde el tema pide no guardar y sale con 31 días.
- Propuesta, pendiente de Annie: que el tema mande una caché corta (5 minutos) solo en las páginas HTML, conservando los 31 días en imágenes, CSS y JS. Si GoDaddy lo ignora, pedirle a su soporte que respete ese encabezado.
- Ningún cambio alcanza a quien ya guardó una página: se le actualiza al recargar o al cumplirse los 31 días.

### Resultado: tema 1.5.100 publicado, GoDaddy ignora el ajuste (27 de diciembre)

- Tema abc2a9b instalado y caché vaciada; las páginas no cambiaron (fuente 64da81c0), por eso no se volvió a sincronizar.
- WordPress ya manda `public, max-age=300, s-maxage=2678400` (visto en una respuesta sin caché), pero la capa de GoDaddy lo reemplaza por `max-age=2678400` en Inicio, Primera consulta, Agendar cita y Blog. **El problema sigue.**
- El ajuste se queda en el tema: no estorba y funcionará solo si GoDaddy empieza a respetar el encabezado.
- No usar `no-store` como atajo sin medirlo: esas respuestas se saltan la caché del servidor y el sitio podría hacerse más lento.
- Pendiente de Annie: pedir a soporte de GoDaddy que respete el `Cache-Control` de WordPress en las páginas HTML.

## Tema 1.5.101 — «¿Cuándo considerar una cirugía de columna?», 27 de diciembre de 2026 (Claude, aprobado por Annie)

- **Excepción al piloto decidida por Annie:** se publica antes del corte del 20 de enero. `fusion-vertebral` y `discectomia` siguen en espera. `/cirujano-de-columna-cdmx/` no cambió.
- **Para medir:** esta página cambió el 27 de diciembre de 2026, cerca de las 15:00. Al evaluarla, separar antes y después de esa fecha; al evaluar el piloto, contar solo las sesiones que empiezan en `/cirujano-de-columna-cdmx/`.
- Base: vista previa de Codex (`.surgery-conversion` en `assets/design.css`). Claude cambió «Ejerce desde 2015» (dato correcto: `/doctor/` dice que ejerce la cirugía de columna desde 2015) por «Alta especialidad en Cirugía de Columna, Universidad La Salle (2015)»; conservó alternativas, riesgos y preguntas para la consulta; alineó los recuadros en celular.
- Fuente a3128719, tema a4b0b74; 168 páginas actualizadas y caché vaciada. Producción a 375 px: 2.79 pantallas, primer botón de agenda a 443 px (0.55; antes, unas 2 pantallas), sin desbordes, un H1, enlaces internos en 200, sin `BreadcrumbList`.
- Falta la lectura del doctor del texto nuevo (flujo de revisión posterior).
- GoDaddy: Claude escribió al chat de soporte por encargo de Annie para que respeten el `Cache-Control` de WordPress; en espera de respuesta.
- **Ajuste pedido por Annie (tema 1.5.102):** junto a las opiniones se agregaron cédulas, EUROSPINE y AMCICO; «Revisado por el Dr.» bajó junto a las fuentes. De AMCICO solo hay constancia como autor de cartel en el congreso de 2026, no de membresía: dice «Autor en el Congreso Nacional AMCICO 2026» hasta que el doctor confirme si es miembro.
- **Inicio, pedido por Annie (tema 1.5.103):** la tarjeta «Una decisión sobre cirugía» llevaba al listado de procedimientos; ahora es la primera, dice «¿Necesitas cirugía?» y lleva a `/procedimientos/cuando-considerar-cirugia/`. No alarga Inicio (3 pantallas en celular). Desde el 27 de diciembre esa página recibe también visitas desde Inicio: separarlas por origen al medir.
- **Membresía AMCICO (tema 1.5.104):** Annie confirmó el 27 de diciembre de 2026 que el Dr. Iván es miembro de AMCICO. La página «Cuándo considerar una cirugía» dice ahora «Miembro de EUROSPINE y AMCICO», en lugar de «Autor en el Congreso Nacional AMCICO 2026».

## Actualización de la tarifa de consulta — Codex

- Annie indicó que la nueva tarifa de consulta es $1,900 MXN. Sustituye el importe anterior de $1,700 MXN en la web, la agenda, los datos estructurados, llms.txt y el texto de las futuras invitaciones de Google Calendar. También se debe igualar Doctoralia.
- Fuente actualizada en GitHub; la publicación de WordPress, la función de agenda y la tarifa del perfil de Doctoralia deben comprobarse por separado. No se modifica el importe de citas ya confirmadas.
- **AMCICO en los perfiles (tema 1.5.105, 30 de diciembre de 2026):** por petición de Annie, `/doctor/` y `/perfil-profesional/` mencionan la membresía de AMCICO en el texto y en `memberOf` del JSON-LD. Falta el certificado de membresía para sumarlo a las constancias (la que hay es de cartel digital).

## Temas 1.5.105 y 1.5.106 — 30 de diciembre de 2026 (Claude)

- **1.5.105 publicado:** consulta a $1,900 (cc4054d8, de Codex) y membresía de AMCICO en los perfiles (506b831f). 168 páginas sincronizadas y caché vaciada. El precio nuevo está en Inicio, Primera consulta, Agenda, Cirugía, Contacto y llms.txt; 165 de 165 direcciones del sitemap responden 200. Doctoralia y la función de agenda las lleva Codex.
- **Copias de 31 días:** se probó `Cache-Control: private, no-cache` en Términos; GoDaddy también lo reemplaza. La prueba se retiró.
- **1.5.106, arreglo propio en el tema** (`ivan_pagina_al_dia` en `functions.php`): si el navegador abre una página desde su copia, pide la actual y, si cambió `Version` del tema, recarga una sola vez. No recarga si la persona ya tocó o escribió algo. Gracias y Cancelar quedan fuera. Por eso cada publicación debe subir `Version` y vaciar la caché.
- Comprobado: la recarga por versión nueva, en servidor local; en el sitio publicado, que la copia vigente no se recarga y no hay errores. Falta verlo en el sitio con la siguiente versión.
- **Copias anteriores a 1.5.106:** las actualiza la etiqueta «Actualizar copias viejas» de Tag Manager (versión 11, publicada el 30 de diciembre a las 11:38 con autorización de Annie; HTML personalizado, All Pages). Si la página no trae `ivan-version`, pide la actual y recarga una sola vez; no recarga si la persona ya usó la página, ni actúa en Gracias o Cancelar. Comprobado en el sitio real: una copia vieja de Agendar cita pasó de $1,700 a $1,900. Se puede quitar en febrero de 2027.
- **Límite:** las copias anteriores al 16 de diciembre solo cargan Tag Manager si la persona aceptó cookies; las demás vencen a más tardar el 16 de enero. Las recargas pueden sumar algunas vistas en Analytics durante enero.
- **GoDaddy, cerrado el 30 de diciembre:** su equipo técnico respondió que en este plan el CDN no se puede modificar ni desactivar; ofrecieron un VPS y no se aceptó. El reemplazo a 31 días sigue (medido a las 11:15), así que el arreglo de 1.5.106 es la solución vigente. Annie tiene el número de caso.
- **Tarifa, decisión del Dr. Iván (30 de diciembre):** el sitio se queda en $1,900. Lo que se agende hoy para la primera parte de enero se cobra a $1,700 y se resuelve en el consultorio. No regresar el precio en el sitio.

## 30 de diciembre de 2026 · Guías para redes

Tres guías educativas en PDF y PNG en `docs/guias/`, adaptadas de los blogs de espalda baja, vértebras y curvas naturales. Incluyen textos para entrega manual en Instagram. Sin publicación en redes ni cambios en WordPress.

- Segunda edición de las tres guías de redes. COLUMNA reúne cinco situaciones cotidianas, MAPA ilustra L4–L5 y CURVAS explica el perfil de la espalda. Se actualizaron los mensajes y los enlaces de lectura.

- Tercera edición de redes. Cada PDF contiene cinco páginas con práctica rellenable y soluciones o plan de ejemplo. Los PNG son portadas. Ilustraciones generadas, sin validación clínica del doctor para esta edición. Sin distribución ni publicación en WordPress.

## Plugin de reseñas de Google (30 de diciembre de 2026, Claude)

- Annie pidió añadirlo. Instalado y activo en WordPress: «Widgets for Google Reviews» 15.2 (Trustindex), versión gratuita, sin cuenta. Conectado al perfil público del Dr.
- Diseño: Slider I, fondo claro, fuente del sitio, nombre e inicial del apellido, sin fotos. Código: `[trustindex no-registration=google]`.
- **Publicado el 30 de diciembre de 2026 en el tema 1.5.107** (GitHub bec825b8), con aprobación de Annie. Sustituye el carrusel de «Cómo vivieron su consulta» en la portada. Lo inserta `ivan_google_reviews` en `functions.php`; si el plugin se desactiva, vuelve solo el carrusel anterior, que sigue en `index.html`.
- En la misma versión se corrigió la calificación de Google de 4.9 a 5.0 (15 opiniones, comprobada en el perfil) en 10 páginas.
- En celular la portada publicada mide 2,623 px (3.23 pantallas), sin desbordes.
- El widget carga un script y los íconos desde `cdn.trustindex.io`, aunque la ficha del plugin dice que no usa servidores externos.
- Las reseñas se actualizan a mano, como máximo cada 10 días (Trustindex.io → Mis reseñas).
- Desde el 30 de diciembre de 2026 las descarga una tarea programada de Claude en la Mac de Annie (`actualizar-resenas-google-dr-ivan`), los días 9, 19 y 29 a la 1 p. m. Primera vez: 9 de enero de 2027. Oculta las que no cumplen la regla y se lo informa a Annie; no responde ni elimina.
- **Regla de Annie (30 de diciembre de 2026): solo se publican reseñas buenas y que concuerden.** Filtro del plugin en 5 estrellas; deben hablar de la atención del Dr. y firmarlas personas. Se ocultó una firmada por un negocio; quedan 8 visibles.
- La página en borrador 1106 de la vista previa se envió a la papelera.

## Bing Webmaster Tools (30 de diciembre de 2026, Claude)

- Sitio dado de alta en la cuenta de Annie (la misma de Search Console y Clarity), verificado con la importación desde Search Console. Bing tiene permiso de solo lectura.
- Mapa `https://drcolumnavertebral.com/sitemap.xml` enviado: estado «Success». El mapa interno lista 165 páginas.
- Enviadas 25 páginas prioritarias: portada, 8 de CDMX, doctor, primera consulta, segunda opinión, 8 de procedimientos y 5 blogs de cirugía.
- Ya indexadas antes del envío: portada, `/cirujano-de-columna-cdmx/` y `/procedimientos/cuando-considerar-cirugia/` (solo se revisaron esas tres).
- Avisos de Bing: descripción de la portada larga (166 caracteres; hay 21 páginas con más de 160) e imágenes sin texto alternativo. Las imágenes son el logo y las portadas de testimonios, con `alt=""` a propósito.
- Rendimiento y rendimiento en IA aún sin datos. Revisar desde el 6 de enero de 2027.
- **Descripciones cortas (tema 1.5.108, fuente f1d65907, 30 dic):** 20 publicadas y comprobadas en el sitio; textos en `docs/seo-geo/descripciones-cortas-2026-12-30.md`. Solo cambió el texto para buscadores. **Pendiente:** publicar la de `/columna/mielopatia-y-compresion-nerviosa/` después de medirla el 12 de enero de 2027.
- La caché puede guardar copias viejas mientras se vacía: si una página sigue igual tras publicar, vaciarla otra vez y volver a revisar.

## Fichas en Apple Maps y Bing Maps (revisión del 30 de diciembre de 2026, Claude; solo lectura, sin cambios)

- **Apple Maps, 5 fichas:** Tlacotalpan 59 (correcta: teléfono 55 7533 9867 y horario de 11 a 20 h; su sitio web es Instagram); Colonia del Valle 237 (mismo teléfono); Casa del Obrero Mundial 237 (sin teléfono); Camino a Santa Teresa 1055 (sitio: facebook.com); Camino a Santa Teresa, Tlalpan (teléfono 55 8896 8286).
- **Bing Maps, 2 fichas vistas:** una con sitio y teléfono correctos y el punto en el lugar correcto, pero con la dirección «Cerrada Tlaxcala 251»; otra en «Calle Oregón 216», Benito Juárez, con el mismo teléfono y sitio.
- **Annie confirmó el 30 de diciembre de 2026: el Dr. atiende solo en Tlacotalpan 59.** Las otras cuatro de Apple y la de Calle Oregón 216 en Bing deben retirarse.
- Datos que van en ambas: Dr. Iván del Castillo Vergara; Tlacotalpan 59, Torre Platino, consultorio 1202, Roma Sur, 06760, Cuauhtémoc, CDMX; 55 7533 9867; https://drcolumnavertebral.com/; lunes a viernes de 11:00 a 20:00.
- **Bing Lugares (31 dic 2026):** ficha importada desde el perfil de Google (permiso dado por Annie, sincronización semanal). Bing la da por verificada, «Publicación pendiente», 7 a 12 días (hacia el 7–12 de enero de 2027): Hospital Ángeles Metropolitano, Tlacotalpan 59, Torre Platino, consultorio 1202; lunes a viernes de 11 a 20 h; descripción «Cirujano de columna…». Desde ahora se edita en Google, no en Bing.
- **Direcciones, según Annie (31 dic 2026):** el Dr. sí atendió antes en Casa del Obrero Mundial 237 y en Camino a Santa Teresa (reportar como «ya no atiende ahí»). Nunca fueron suyas: Cerrada Tlaxcala 251, Calle Oregón 216, Casa del Obrero Mundial 215 y Colonia del Valle 237 (reportar como «dirección equivocada»). Todas se retiran.
- **Teléfono, decisión de Annie (31 dic 2026):** el único es 55 7533 9867. El 55 8896 8286 se retira de donde aparezca; hasta ahora solo se ha visto en la ficha de Apple de Camino a Santa Teresa, Tlalpan, y se va al pedir el retiro de esa ficha. En Doctoralia aparece además un número que empieza con 55 5922: Annie confirmó que es del consultorio y se deja ahí; no cambiarlo. En sitio, Google, Apple y Bing va solo el 55 7533 9867.
- **Soporte de Bing, pendiente de enviar:** el 31 dic 2026 el chat estaba desconectado (atiende de lunes a viernes de 8:00 a 16:30; no indica zona horaria). Volver a intentar el lunes 4 de enero de 2027 en Bing Lugares, Ayuda, «Comunicarse con el soporte técnico», México, Español. Mensaje aprobado por Annie: «Hola. Administro la ficha del Dr. Iván del Castillo Vergara, cirujano de columna. Su único consultorio está en Tlacotalpan 59, Torre Platino, consultorio 1202, Roma Sur, 06760, Ciudad de México, tel. 55 7533 9867. Esa ficha ya se importó desde Google y está pendiente de publicación. En Bing Maps aparecen otras fichas suyas con direcciones equivocadas, donde nunca ha atendido: Cerrada Tlaxcala 251, Calle Oregón 216 y Casa del Obrero Mundial 215. ¿Pueden retirarlas o unirlas con la ficha correcta, para que los pacientes no lleguen a otro lugar?»
- **Bing, ficha anterior duplicada:** la que decía «Cerrada Tlaxcala 251» ya tiene guardada Tlacotalpan 59, pero sin publicar (solo ofrece PIN por carta; no se pidió). «Eliminar de esta cuenta» no se usó: no consta que la quite del mapa. Annie confirmó que Cerrada Tlaxcala 251 y Calle Oregón 216 **nunca** fueron direcciones del Dr. Falta pedir al soporte de Bing (chat en español, México) que retire esas dos y Casa del Obrero Mundial 215.
- **Apple Business, en revisión desde el 30 de diciembre de 2026:** cuenta a nombre de Iván; dominio verificado; Annie subió el aviso de COFEPRIS y envió la ficha de Tlacotalpan 59 (nombre con acentos, sitio web en lugar de Instagram, 11 a 20 h). Apple indica hasta 5 días. Al aprobarse: comprobar que la ficha pública muestre Torre Platino consultorio 1202, y pedir el retiro de las cuatro fichas viejas.
- **Perfil de Apple armado (30 dic 2026, por encargo de Annie; todo «En revisión»):** isotipo como logotipo, portada del Dr. con el microscopio, tres fotos (dos de la sala de espera y un retrato, tomadas de la ficha de Google) y la descripción aprobada para Google, recortada a 500 caracteres; menciona Torre Platino, consultorio 1202. Imágenes en la carpeta del doctor, «01 Marca y logos/Ficha de Apple». No se subieron anuncios con texto, testimonios, quirófano con paciente visible ni la foto con el letrero del hospital: Apple pide tener los derechos de las marcas y personas que aparecen.
- **DNS en GoDaddy (30 dic 2026, autorizado por Annie):** se agregó un TXT en `@` con `apple-domain-verification=…`. No borrarlo. No se tocó ningún otro registro; sitio y correo comprobados.
- **Material de la ficha:** `docs/apple-business/` (ficha, fotos, destacados, WhatsApp, pasos y propuestas para el sitio). Nada de `propuestas-sitio.md` está aplicado.
- **Datos de Annie (30 dic 2026):** consultorio en el piso 2; urgencias de columna a toda hora por WhatsApp; hay estacionamiento, una sola entrada para consultorios y hospitalización, y sin registro para consultorios; en Apple se acepta la foto del Dr. en cirugía si no sale el paciente.
- **Cédulas, resuelto:** profesional 6382822 y especialidad 09185550, como en la receta (indicación de Annie). Publicadas con su nombre en todo el sitio, junto con piso, urgencias y enlace del mapa: tema 1.5.110, GitHub d0da328e; 165 páginas comprobadas.
- **Apple, revisado el 31 de diciembre de 2026:** la organización ya está «Verificada»; la ficha de Tlacotalpan 59 sigue «En revisión». Son dos trámites distintos.
- **Textos de Apple, aprobados por Annie (30 dic 2026):** descripción con cédulas y tres destacados, en `docs/apple-business/`. Subirlos cuando Apple apruebe la ficha; hay que iniciar sesión de nuevo.
- **Aviso de publicidad de COFEPRIS (prioritario):** preparado en `docs/apple-business/aviso-publicidad.md`; falta que el Dr. Iván lo revise y lo firme en DIGIPRiS con su e.firma.
- Pendiente: aprobación de Apple y publicación de Bing; después, retirar las fichas viejas.


## Migración de direcciones sin carpetas — 30 de diciembre de 2026 (Codex)

- Petición de Annie: quitar carpetas de las URLs, empezando por los padecimientos de Columna; no se trata solo de añadir canónicas. La hoja de Memo `urls sitio web - Dr ivan`, `Hoja 1!E4:F18`, contiene 15 parejas exactas: nueve padecimientos y seis páginas de Atención. Se conservan esos destinos, incluida `/fracturas-y-traumatismos-atencion/` para evitar la colisión con el padecimiento.
- Auditoría previa del sitemap: 165 páginas con HTTP 200, canónica propia y sin noindex. La URL corta del ejemplo respondía 301 hacia la ruta con `/columna/`. Googlebot y Bingbot tienen acceso permitido y reciben HTML con 200. Eso no confirma que todas estén indexadas. Bing ya tiene el sitemap enviado; falta inspeccionar las direcciones nuevas después de publicar.
- Fuente preparada: 15 páginas trasladadas sin cambiar sus textos médicos, enlaces internos y URLs de los datos estructurados actualizados, registro de 301 y mapa mantenido en `docs/migraciones-url.json`. El verificador SEO reconoce la categoría de las páginas también en la raíz. Los índices y las etiquetas de menú Columna y Atención se conservan.
- **Estado: publicado el 30 de diciembre en el tema 1.5.109 (9dbbfcc) y comprobado el 31** (ver la auditoría de fin de año). Plan original: el tema debe reutilizar los IDs de WordPress al quitar el padre, mantener las revisiones, crear las redirecciones 301 en Redirection y conservar 165 URLs públicas en el sitemap. Después: vaciar caché, comprobar 15 destinos 200 y 15 orígenes 301 en un salto; revisar canónicas, schema y enlaces; comprobar a 375 y 1440 px; remitir los destinos a Google y Bing sin prometer indexación.

## Auditoría de fin de año — 31 de diciembre de 2026 (Claude, a petición de Annie; solo lectura)

- Reporte completo en la carpeta del doctor: «Auditorías SEO/2026-12-31 Reporte de fin de año.pdf». No se cambió el sitio ni la configuración de las cuentas; Keyword Planner guardó solo un borrador de plan con la consulta de volúmenes.
- **Direcciones sin carpetas:** 15 de 15 destinos con 200 y canónica propia; 15 de 15 orígenes con 301 en un salto; ningún enlace interno a las rutas viejas. Google ya rastreó `/mielopatia-y-compresion-nerviosa/` y `/hernias-y-nervios/`, pero aún elige la dirección anterior como canónica. Revisar el 12 de enero de 2027.
- **Sitio:** 165 páginas con 200, un H1, sin `BreadcrumbList`, sin duplicados y sin desbordes a 375 px. Los blogs miden 5.2 pantallas de mediana en celular.
- **Clics muertos, sin arreglar:** 60 de 500 sesiones en 7 días (12 %); 97 de 1,061 en 30 días (9.1 %). En procedimientos, unos 28 de 68 toques caen en la lista «Preguntas para llevar a consulta» (8 páginas). En blogs, en títulos con ícono, puntos clave y portada. Propuesta pendiente de Annie: responder las preguntas, enlazar los puntos clave y quitar al ícono el aspecto de botón. Fusión vertebral y Discectomía siguen en espera hasta el 20 de enero.
- **Medición:** `assets/cookie-consent.js` no cuenta el botón «Solicitar primera consulta» (167 enlaces). Ads registra 0 conversiones en diciembre y varios objetivos piden atención; falta comparar con las citas reales.
- **Enlaces del NHS con 404:** `spinal-stenosis` (blogs `ciatica-u-otro-dolor-de-pierna` y `es-bueno-caminar-estenosis-lumbar`) y `cauda-equina-syndrome` (`dolor-espalda-senales-de-alarma`).
- Perfil de Google: una opinión nueva de 5 estrellas sin responder. Bing: mapa leído, sin datos de rendimiento todavía.


## Revisión funcional de clics — 31 de diciembre de 2026 (Codex)

- Revisión del sitio publicado a 375 × 812 y 1440 × 900, sin crear reservas: la agenda muestra horas, cambia de mes, permite elegir otra fecha, explica los días sin horarios y encuentra el siguiente disponible. Elegir una hora abre el formulario; el envío vacío enfoca Nombre y pide completarlo. Menú móvil, carrusel y certificaciones responden.
- **Falla confirmada:** al seleccionar una hora en móvil, el WhatsApp flotante tapa parte del campo Correo y recibe el toque en esa zona (`elementFromPoint` confirmó el enlace flotante). En escritorio no se reprodujo. La corrección oculta temporalmente el acceso flotante mientras el formulario de reserva está abierto, hasta 800 px. Al cerrar el formulario vuelve a mostrarse. Versionado de `booking.css` de 14 a 15 en ambas páginas con agenda.
- El enlace «equipo médico» no estaba roto: `data-section="equipo"` lleva a su sección y enfoca el encabezado. Se comprobó en el navegador; no se modificó. Los toques de Clarity sobre texto o tablas no se convirtieron en enlaces inventados.
- Estado: corrección comprobada en vista previa local (375 px en ambas agendas, formulario abierto y cerrado; 1440 px sin ocultar el acceso flotante), guardada en GitHub; **publicada con el tema 1.5.112 el 31 de diciembre** (el 1.5.111 no llegó a instalarse; Claude comprobó en la agenda real a 375 px que WhatsApp ya no tapa Correo). La prueba visual local reproduce solo el estado abierto/cerrado del formulario, sin ejecutar la agenda ni enviar solicitudes. Después de instalar el tema falta volver a verificar el formulario real en ambas páginas.
- No se enviaron confirmaciones, invitaciones ni cancelaciones reales durante esta revisión. La prueba completa de creación/cancelación no forma parte de lo comprobado hoy.


## Origen y día de cada cita — 31 de diciembre de 2026 (Claude, aprobado por Annie)

- **Publicado:** migración `202612310001_booking_source.sql` y función `agenda` en Supabase; tema 1.5.112 (a6f949e4), 168 páginas sincronizadas, caché vaciada, 165 de 165 direcciones con 200.
- Cada cita nueva guarda una etiqueta general de origen (anuncio, google, otro_buscador, ia, redes, doctoralia, otro_sitio, directo). Se recuerda solo mientras la pestaña está abierta, así que «anuncio» es un mínimo. Sin datos del paciente. El día de reserva ya existía en `attempts.created_at`.
- **Consulta:** `select * from booking_private.reservas_por_mes;` en Supabase. Las pruebas del equipo también cuentan: 16 filas de diciembre anteriores a este cambio y la del 31 de diciembre no son pacientes.
- **Precio de la invitación:** la función publicada seguía en $1,700, aunque GitHub ya tenía $1,900 desde el 30 de diciembre. Quedó en $1,900 y se comprobó en una invitación real.
- **Prueba real:** reserva sintética del 20 de enero a las 16:00, registrada como «anuncio» con 20 días de anticipación, y cancelada desde el sitio. No quedó activa.
- **Avisos:** Annie no quiere párrafos ni avisos nuevos de privacidad; solo se amplió una frase existente de `/privacidad/`.
- **Archivos en Supabase:** el editor muestra dos veces cada `.mjs` de la función; las dos copias se dejaron iguales a GitHub.
- Sigue sin publicar el arreglo de clics muertos de blogs y procedimientos: espera la revisión del Dr. de las 18 respuestas.


## Preguntas para llevar a consulta — Codex, coordinado con Claude

- Annie pidió resolver los clics fallidos. Claude confirmó el traspaso y dejó seis páginas disponibles; las cuatro páginas reservadas siguen fuera del cambio. Los blogs no se incluyen.
- 18 preguntas convertidas en desplegables nativos con respuestas breves, foco visible y control por toque, Enter y Espacio. Funcionan sin JavaScript. Se corrigieron generalizaciones del borrador y se contrastaron fuentes clínicas. No consta lectura nueva del Dr.; queda pendiente su revisión clínica posterior.
- Vista previa: 18 de 18 abren/cierran en móvil y escritorio, sin desbordes; unas 2.6 pantallas con respuestas cerradas. Informe y fuentes en `docs/preguntas-consulta-interaccion.md`.
- Estado: **publicado y comprobado en producción en el tema 1.5.113** (fuente `4df01b5e`, tema `249ff84`). WordPress confirmó 0 páginas creadas y 168 actualizadas; GoDaddy confirmó el vaciado de caché. Las 18 preguntas abren y cierran en las seis páginas públicas a 375 y 1440 px, con toque/clic, Enter y Espacio. Canónicas propias y GTM-MQMHWNXK presentes. Altura móvil con respuestas cerradas: 2.58–2.64 pantallas; sin desbordes. No equivale a haber corregido todos los clics muertos de Clarity.


## Sin síntomas de urgencias en páginas de servicios — 31 de diciembre de 2026 (Claude, decisión de Annie)

- Annie pidió quitar de las páginas informativas de servicios los síntomas para acudir a urgencias. Se retiraron de 23 páginas (padecimientos, especialistas, procedimientos, contacto, segunda opinión y 404), incluida la pregunta de urgencias de `procedimientos/recuperacion/`, que además no coincidía con los blogs. **No volver a añadirlos en esas páginas.**
- Se conservan: «recibe urgencias de columna por WhatsApp» (es un servicio), el aviso médico desplegable, términos y uso aceptable, y la nota de `primera-consulta/gracias/`.
- Sin tocar hasta el 20 de enero por el piloto: `cirujano-de-columna-cdmx/` y `procedimientos/cuando-considerar-cirugia/`. Los blogs no se cambiaron.
- **Publicado** con el tema 1.5.114 (2d1d987a): 168 páginas sincronizadas, caché vaciada; el texto publicado coincide con GitHub y la página 404 ya no muestra el aviso.


## Foto de Segunda opinión — 31 de diciembre de 2026 (Claude, aprobado por Annie)

- La foto del Dr. en `/segunda-opinion/` se recortaba a los ojos entre 500 y 900 px. Ahora, de 521 a 900 px va vertical junto a las situaciones; hasta 520 px mide 200 px de alto y muestra el rostro completo. Solo cambió `assets/design.css`. A 375 px la página mide 2.89 pantallas.
- **Publicado** con el tema 1.5.115 (22cbf4d6) y comprobado en el sitio a 375, 520, 768, 850 y 1440 px, sin desbordes.
- **Ajuste publicado con el tema 1.5.116 (fea2fc96):** entre 430 y 520 px la foto aún cortaba la barbilla. Ahora va vertical desde 441 px y, en celulares, su alto es proporcional (64vw). Mirada en capturas de 320 a 1440 px. A 375 px la página mide 2.94 pantallas.

## Revisión visual del sitio — 31 de diciembre de 2026 (Claude)

- 168 páginas publicadas revisadas a 375, 768 y 1440 px: sin desbordes, imágenes rotas ni errores del sitio.
- Cuatro hallazgos, **corregidos y publicados con el tema 1.5.117 (c007d869)** por aprobación de Annie:
  1. Páginas de los tres integrantes del equipo: en tableta la foto se corta a 80 px de alto y no se ve el rostro (`design.css`, `.page-head.has-hero .post-hero img`).
  2. Celular y tableta: los enlaces dentro de párrafos (`mobile.css`, `.prose a:not(.button)`, `inline-flex` de 44 px) saltan de renglón y dejan paréntesis sueltos. No aplicar a las 4 páginas en medición hasta el 20 de enero de 2027.
  3. Agenda: el mes sale «Enero De 2027» (`booking.css`, `capitalize`).
  4. `/videos/` dice «Próximamente podrás escuchar a pacientes…», aunque la portada ya tiene tres testimonios en video. Ahora muestra esos mismos tres testimonios y se quitó «Próximamente» de su descripción.
- **Pendiente para el 20 de enero de 2027:** al terminar la medición, quitar del bloque «Enlaces dentro de un párrafo» de `design.css` las excepciones `.page-id-47`, `.page-id-48`, `.consulta-local` y `.surgery-conversion`.

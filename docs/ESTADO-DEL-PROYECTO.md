# Estado del proyecto — actualizado el 10 de diciembre de 2026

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

## Pendientes confirmados

| Prioridad | Tarea | Quién / condición de cierre |
| --- | --- | --- |
| Media | Reflejar en la página de revisión que el contenido ya está aprobado | Annie indicó que todo lo publicado hasta el 9 de diciembre ya estaba aprobado; los contadores de la herramienta (51 pendientes en la última lectura) no se han puesto al día. Las páginas nuevas se publican primero y el doctor las revisa después |
| Alta | Aplicar el plan de la auditoría SEO del 9 de diciembre | Auditoría terminada: 72/100. Informe, plan de acción y PDF en la carpeta del doctor (`Auditorías SEO/2026-12-09/`, fuera de Git). Ver «SEO: acuerdos vigentes» abajo |
| Media | Decidir si hace falta un recordatorio propio al paciente | Invitación y correo de cancelación comprobados en una prueba real del 9 de diciembre. La API configura recordatorios del organizador; no hay recordatorio propio garantizado al paciente 24 h antes |
| Media | Retirar el secreto OAuth antiguo del cliente | Verificar primero que Supabase usa el secreto nuevo; retirar únicamente el antiguo desde Google Cloud. No registrar secretos en Git |
| Condicional | Migrar propiedad de calendarios si se quiere cerrar la cuenta personal | No cerrar la cuenta actual. Requiere plan para eventos existentes, enlaces de cancelación, IDs de Supabase y Doctoralia; no es requisito para seguir reservando |

Revisión del contenido: https://claude.ai/artifact/TpC85djnfuhc8K5gzCoDfi . Los contadores son el estado de esa herramienta en la última consulta, no prueba de que el doctor nunca haya leído una página.

## SEO: acuerdos vigentes (10 de diciembre)

Para que Claude y Codex trabajen con lo mismo. Si algo de aquí cambia, actualizarlo antes de actuar.

- **Una página por búsqueda.** «cirujano de columna cdmx» la atiende `/cirujano-de-columna-cdmx/` (publicada el 9 de diciembre, enlazada desde el pie de todas las páginas). No dar ese título ni ese texto a otra página.
- **`/columna/` es el índice de padecimientos.** Si se refuerza: título y H1 «Padecimientos de columna», introducción breve y enlace visible a `/cirujano-de-columna-cdmx/` y a `/agendar-cita/`. Solo con aprobación de Annie.
- **Medir antes de cambiar.** Los datos de 28 días de Search Console del 10 de diciembre son casi todos anteriores a las páginas locales. Revisar «cirujano de columna cdmx» y «cirugía de columna» entre el 29 y el 31 de diciembre.
- **Mielopatía:** juzgar el total de sus páginas, no una sola URL; el 8 de diciembre se separó una búsqueda por página.
- **«ortopedista cdmx»:** segunda fase; ya existe `/blog/ortopedista-traumatologo-cirujano-de-columna/`.
- **No tocar indexación** mientras siga la validación del 8 de diciembre en Search Console.
- **Horario real: lunes a viernes de 11:00 a 20:00** (confirmado por Annie el 10 de diciembre). El sitio ya lo dice; falta corregir Facebook, que dice 10:00 (lo hace Annie).
- **«Atención de emergencias»:** no repetirla en textos nuevos hasta definir por qué medio y en qué horario.
- **Hecho de la auditoría:** Gracias y Cancelar fuera de Google y del sitemap (tema 1.5.73); página OLIF publicada.
- **Pendiente de la auditoría, con decisión de Annie:** Doctoralia (sitio web antiguo y dos teléfonos), quitar `priceRange` de la portada, unificar el número de opiniones (145), enlazar las 14 páginas de `/noticias/` sin enlaces, banner de cookies que tapa WhatsApp en celular, títulos de más de 65 caracteres.
- **Reglas que no cambian:** sin `BreadcrumbList`; sin medicamentos ni costos en el blog; método `docs/seo-geo/motor-contenido-medico.md` para cada artículo médico.

## Decisiones y límites

- WhatsApp automático está en pausa por decisión de Annie (no puede quitar el número de la app); no se contrata proveedor ni se cambia su número.
- Google Calendar conserva los calendarios personales, pero la autorización de web y Doctoralia usa info@ desde el 3 de diciembre. Las pruebas reales de ese día confirmaron bloqueo y liberación en ambos.
- Las eliminaciones desde Calendar y la autocancelación tienen pruebas históricas reales documentadas en `services/agenda-supabase/GOOGLE-CALENDAR.md`; no se repitieron en este cierre.
- No modificar GTM/Analytics sin una solicitud específica: Annie quiere hacer esos cambios ella misma.
- No dar por terminadas indexación en Search Console, rendimiento real, autorización DKIM de Google o auditoría completa por pasar pruebas locales o publicar un registro DNS.
- Este cierre no cambia páginas médicas, CSS, plugin ni servicio desplegado. Las modificaciones son pruebas y documentación: no requieren reinstalar WordPress o Supabase.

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

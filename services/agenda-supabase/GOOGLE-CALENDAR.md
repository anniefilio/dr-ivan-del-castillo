# Google Calendar y página de gracias

Estado actualizado el 9 de diciembre de 2026: **el formulario propio está activo en producción**, con Google Calendar, cancelación y redirección a Gracias. La disponibilidad pública se comprobó el 9 de diciembre; las últimas pruebas reales documentadas de reserva/cancelación son del 1 y 3 de diciembre (al final de este documento). Las pruebas automáticas usan proveedores simulados y no sustituyen esas pruebas reales. No hay credenciales en el repositorio.

La cuenta autorizada vigente es info@ desde el 3 de diciembre. Los calendarios conservan su propietario personal y sus IDs. Los apartados de instalación y activación siguientes son una referencia de despliegue, no tareas todavía pendientes. Consulta [el estado general](../../docs/ESTADO-DEL-PROYECTO.md) antes de repetir una configuración.

## Flujo nuevo

1. El formulario del sitio pide al servidor los horarios libres.
2. El servidor consulta exclusivamente disponibilidad (FreeBusy) de los cuatro calendarios configurados: Ivan, Agenda Eleonor, Docplanner y Familia. Si falta uno o no tiene permisos, no ofrece horarios.
3. El paciente selecciona horario y escribe nombre, apellido, correo y teléfono. Acepta el aviso de privacidad y completa la verificación contra automatización.
4. El servidor vuelve a consultar disponibilidad, toma el bloqueo persistente de Postgres y crea un evento privado en el calendario del doctor. Envía invitación con `sendUpdates=all`.
5. Solo una respuesta de Google con estado confirmado, ID, horario y asistente correctos produce una confirmación. Solo esa respuesta permite navegar a `/agendar-cita/gracias/`. No se añaden datos personales a la URL, a Analytics ni a almacenamiento del navegador.
6. Una respuesta incierta bloquea reintentos. La referencia se revisa de forma privada; no se afirma que la cita falló ni se crea otra automáticamente.

Reglas del sitio: lunes a viernes, 11:00–20:00, última cita a las 19:00, duración 60 minutos, mínimo 24 horas y horizonte de 60 días (`HORIZON_DAYS` en google-calendar.mjs y `data-booking-horizon` en la página; eran 21 hasta el 3 de diciembre de 2026), zona `America/Mexico_City`. Los periodos ocupados se bloquean, incluidos los eventos de día completo devueltos por Google. FreeBusy no replica las excepciones de una página de reservas: es obligatorio revisar que las vacaciones, ausencias y otros bloqueos estén como eventos ocupados en alguno de los cuatro calendarios.

## Conexión privada necesaria

Proyecto previsto: `kpxchhavqhqwvsmzrbyo`. Revisar primero las migraciones y funciones que ya existan. No tocar el servicio de facturación ni modificar el working directory de la integración de GitHub, porque podría desplegar otras carpetas.

- Habilitar Google Calendar API en el proyecto Google Cloud autorizado del doctor.
- Crear un cliente OAuth y obtener autorización offline de **la cuenta que administra el calendario del doctor**. El administrador debe aprobar el acceso. No usar la cuenta personal de Annie por suposición.
- Permisos necesarios: `https://www.googleapis.com/auth/calendar.events` y `https://www.googleapis.com/auth/calendar.events.freebusy`. Permiten administrar eventos y consultar disponibilidad; no requieren Gmail ni Drive. El token debe tener acceso a los cuatro calendarios.
- Copiar los IDs reales desde la configuración de los calendarios. No inferirlos por su nombre ni usar `primary`.
- Guardar `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`, `GOOGLE_CALENDAR_ID` y `GOOGLE_CALENDAR_BUSY_IDS` en Edge Function Secrets. El último valor es un arreglo JSON de cuatro IDs únicos, incluido el calendario de destino.
- Crear un widget Turnstile para `drcolumnavertebral.com`. Guardar su secreto como `TURNSTILE_SECRET_KEY`, su hostname esperado y usar la clave pública solamente en el formulario, con acción `appointment`. El servidor valida éxito, hostname y acción. No registrar tokens ni claves en logs o Git.
- `BOOKING_PROVIDER=google`, `ALLOWED_ORIGINS=https://drcolumnavertebral.com`, `BOOKING_ENABLED=false` durante configuración. Generar `BOOKING_SIGNING_SECRET` privado, de al menos 32 caracteres.
- Solo después de revisar las reglas reales, usar `GOOGLE_SCHEDULE_REVIEWED=true`.

## Activación controlada

1. Guardar código en GitHub. Revisar las migraciones `202611110001_private_booking.sql` y `202611300001_google_booking.sql` y el esquema privado antes de aplicar. Hacer dry-run y desplegar únicamente la función `agenda` desde esta carpeta, sin cambiar la integración de GitHub de todo el proyecto.
2. Verificar OAuth, permisos de los cuatro calendarios, bloqueos, horario, recepción de invitación, reintentos y concurrencia **en un calendario de prueba**. Las pruebas incluidas no sustituyen una prueba real en Postgres ni Google.
3. Revisar los avisos de privacidad para explicar el procesamiento transitorio de contactos en Supabase, la invitación de Google y la verificación de Cloudflare. Conservar el plugin de consentimiento y la carga de Analytics únicamente desde GTM.
4. Poner URL real del endpoint en `frontend/google-booking.html`, junto con la clave pública Turnstile. Nunca secretos. El fragmento va acompañado de `assets/booking-core.js` y `assets/booking.js`, con nuevas versiones de caché. Ajustar la ruta con prefijo en la copia de GitHub Pages; el tema de WordPress normaliza los enlaces locales.
5. Sustituir los embeds antiguos del sitio en una sola publicación; no dejar una segunda vía de reserva visible junto al formulario nuevo. Habilitar el servidor solamente cuando los pasos anteriores estén verificados.
6. Conservar el texto de Gracias y el enlace privado de cancelación implementado en esta integración (ver «Cancelación del paciente»). Google envía una invitación de evento; no reintroducir el flujo del embed antiguo.
7. Armar tema desde `git archive HEAD`, publicar, sincronizar páginas y vaciar caché. Verificar móvil (375 px) y escritorio. La reserva de prueba debe redirigir en la misma pestaña; un error nunca debe hacerlo.

## Límites operativos que siguen vigentes

- Google Calendar no tiene una operación atómica "crear solo si sigue libre". El bloqueo Postgres evita dos reservas del servidor en un mismo horario; no serializa escrituras externas de Google, Doctoralia u otros operadores. Se revalida disponibilidad inmediatamente antes del alta, pero una escritura externa concurrente sigue requiriendo revisión operativa. No alterar la integración Doctoralia.
- La disponibilidad reconcilia las reservas Google confirmadas: libera un horario únicamente si los cuatro calendarios lo muestran libre y Google confirma que el evento original se canceló o cambió de horario. Un evento inaccesible, una respuesta incierta o un error conserva el bloqueo. Los intentos pendientes o inciertos requieren revisión privada; nunca se liberan automáticamente. Las pruebas reales de eliminación y autocancelación están documentadas al final; repetirlas tras cambios de credenciales, calendario o proveedor.
- La invitación no garantiza la entrega de correo ni un recordatorio al invitado 24 horas antes: los recordatorios del evento dependen de Google y de los ajustes del destinatario. El recordatorio configurado en la API corresponde al calendario organizador.
- No usar una visita directa a gracias como prueba de reserva ni como conversión confirmada. No se añadieron conversiones falsas ni se cambiaron etiquetas de GTM.

## Pruebas sin datos reales

```sh
node --test services/agenda-supabase/tests/google-calendar.test.mjs tests/booking-redirect.test.cjs
node --input-type=module -e "import('./services/agenda-supabase/tests/gateway.test.mjs').then(async m=>console.log(await m.runTests()))"
```

Incluyen calendarios inaccesibles, solapamientos, límites temporales, OAuth, invitación, confirmación incorrecta, errores, ID determinista, duplicados, verificación contra bots, consentimiento y redirección exclusivamente después de confirmación válida. No reservan citas reales.

Fuentes oficiales:
- https://developers.google.com/workspace/calendar/api/v3/reference/freebusy/query
- https://developers.google.com/workspace/calendar/api/v3/reference/events/insert
- https://developers.google.com/identity/protocols/oauth2/web-server
- https://developers.cloudflare.com/turnstile/get-started/server-side-validation/

## Cancelación del paciente (preparada el 1 de diciembre de 2026)

La reserva y su redirección se verificaron en WordPress con una cita sintética para info@drcolumnavertebral.com. La cita se canceló en Google y el horario volvió a ofrecerse. Nunca se usaron datos de pacientes para la prueba.

El nuevo flujo de autocancelación usa un enlace privado firmado en la invitación de Google y un botón en Gracias. Visitar el enlace solo consulta el estado; el paciente debe confirmar y pasar Turnstile. El servidor verifica que sea el evento privado creado por el sitio, lo cancela con notificación a invitados, comprueba `status=cancelled` y ejecuta `agenda_google_cancel` para liberar únicamente ese intento. Una reserva posterior en el mismo horario no se modifica. Si falla el paso de base de datos, el cliente no afirma que terminó y permite reintentar de forma idempotente.

Rechazar una invitación no ejecuta la cancelación. Las citas movidas o ya iniciadas se gestionan con el consultorio. Si hay otro evento ocupado en alguno de los cuatro calendarios, ese periodo no se ofrece aunque el bloqueo de la cita cancelada ya haya sido retirado.

Aplicar `202612010001_google_cancellation.sql` y verificar `tests/cancellation-contract.sql` antes de desplegar los cuatro módulos de la función agenda. El RPC solo es ejecutable por service_role. No registrar el cuerpo de `/cancellation` ni el enlace privado. El fragmento del enlace se elimina mediante `cancel-bootstrap.js` antes de cargar analítica; solo se conserva en memoria mientras está abierta esa página. El botón de Gracias usa almacenamiento de sesión opcional, sin datos de contacto; la invitación contiene el enlace aunque el navegador bloquee ese almacenamiento.

WhatsApp automático fue descartado por Annie; no es un pendiente de activación. No se migró ni registró de nuevo el número.

## Enlace corto de cancelación (1 de diciembre de 2026)

La invitación muestra «Cancelar mi cita» como enlace HTML, no la dirección completa. El enlace nuevo mide unos 140 caracteres: lleva solo la clave del intento y la hora, firmadas; la referencia del evento se recalcula en el servidor. Los enlaces largos emitidos antes siguen funcionando. Requiere volver a desplegar la función `agenda`; no requiere publicar WordPress.

## Historial: cuenta y avisos del 1 de diciembre (cuenta sustituida el 3 de diciembre)

- En esa fecha la API usaba la cuenta de Google personal del doctor, la misma que sincronizaba Doctoralia. La autorización vigente pasó a info@ el 3 de diciembre, como se documenta debajo. En esa configuración `GOOGLE_REFRESH_TOKEN` se autorizaba con la cuenta personal y `GOOGLE_CALENDAR_ID` identificaba su calendario. No anotar ese correo en el repositorio.
- Cada cita invita al paciente y a info@drcolumnavertebral.com; ninguno ve al otro invitado. La cancelación avisa a ambos.
- Al cancelar se borra el evento de Google. Doctoralia libera el horario solo si su sincronización con ese calendario de Google está activa: revisarlo en Doctoralia.
- `GOOGLE_CALENDAR_BUSY_IDS` acepta de 1 a 10 calendarios distintos e incluye siempre `GOOGLE_CALENDAR_ID`.

## Paso a info@ (3 de diciembre de 2026)

Objetivo: que todo funcione con info@drcolumnavertebral.com para poder cerrar después la cuenta personal del doctor. Los calendarios **no cambian de lugar**: siguen siendo los mismos cuatro (Ivan, Agenda Eleonor, Docplanner, Familia) y sus IDs no cambian, así que no hubo citas que mover.

Hecho:
- Los cuatro calendarios están compartidos con info@: Ivan, Agenda Eleonor y Docplanner con «Realizar cambios y administrar el uso compartido»; Familia solo lectura. Los cuatro aparecen en el Calendar de info@.
- Doctoralia (Ajustes → Sincronice otros calendarios, vía Cronofy) se reconectó con info@ en modo «Ambos». Bloquea horas solo con «Ivan», igual que antes, y sigue escribiendo sus citas en el mismo calendario Docplanner, que ya está en `GOOGLE_CALENDAR_BUSY_IDS`.
- El cliente OAuth «Agenda web Dr Ivan — Supabase» está en el Google Cloud de info@ (proyecto «My First Project»), externo y en producción.
- Agenda del sitio: el cliente OAuth se autorizó con info@ (mismos dos permisos, vía OAuth Playground; se agregó `https://developers.google.com/oauthplayground` como URI de redirección). En Supabase se reemplazaron `GOOGLE_CLIENT_SECRET` (secreto nuevo) y `GOOGLE_REFRESH_TOKEN` (de info@). `GOOGLE_CALENDAR_ID` y `GOOGLE_CALENDAR_BUSY_IDS` no cambiaron. Verificado: la página Agendar cita sigue mostrando horarios. Desde ahora las citas del sitio las crea info@ en el calendario «Ivan».

- Prueba real (3 dic): cita sintética del sitio el 23 dic 17:00 para el correo de Annie. Quedó en «Ivan» con «Creado por: info@». Bloqueó las 17:00 en el sitio y en Doctoralia; una cita real de Doctoralia (21 dic 18:00) bloquea el sitio. Se canceló con «Cancelar mi cita» y el horario volvió a ofrecerse en ambos.
- Se quitaron de la cuenta personal los permisos de Cronofy y de «Agenda del Dr. Iván del Castillo». Después la agenda del sitio siguió mostrando horarios y Doctoralia siguió conectado con info@: ya no dependen de la cuenta personal.
- El organizador que ve el paciente sigue siendo la cuenta personal, porque es la dueña del calendario «Ivan». Cambiarlo exige escribir en un calendario de info@ (otro `GOOGLE_CALENDAR_ID`), lo que rompe los enlaces de cancelación de citas ya agendadas y obliga a sincronizar ese calendario en Doctoralia: se deja para la mudanza de calendarios.

Pendiente:
- En Google Cloud, inhabilitar y borrar el secreto viejo del cliente OAuth («…n3nJ»); Supabase ya usa el nuevo.
- **No cerrar la cuenta personal del doctor**: los cuatro calendarios siguen viviendo en ella.
- Antes de cerrar la cuenta personal habrá que mover los calendarios (o sus eventos) a info@ y volver a apuntar Doctoralia y los IDs de Supabase.


## Reparación y prueba real de conexión (1 de diciembre de 2026)

Supabase tenía un cliente OAuth correcto, pero su secreto y token de renovación no coincidían con la autorización vigente. Los registros devolvían `invalid_client` e `invalid_grant`. Se guardaron el secreto habilitado y el token correspondiente exclusivamente en Supabase; se verificaron sus huellas sin publicar sus valores. No se cambió el calendario organizador ni la conexión de Doctoralia.

Prueba autorizada: reserva sintética «PRUEBA WEB CONEXION», 3 de diciembre de 2026 de 17:00 a 18:00 (Ciudad de México), para el correo del consultorio. La web confirmó y abrió Gracias; el evento apareció en el calendario personal del doctor. Se borró desde Google Calendar usando «Borrar evento» y «Enviar». El evento desapareció y las 17:00 volvieron a ofrecerse en una consulta nueva de disponibilidad de la web, liberando también el bloqueo de la aplicación. Se verificó recepción tanto de la invitación como del correo de cancelación en el buzón del consultorio. La cita de prueba quedó cancelada.

La lectura correcta de `/health` solo prueba que la función está activa; no comprueba OAuth ni disponibilidad. Ante un fallo operativo, verificar disponibilidad real y los registros seguros de la etapa `token` antes de afirmar que Google está conectado. No sustituir una prueba real por la sola existencia de las variables de entorno.

WhatsApp automático quedó descartado por la usuaria. No se contrató proveedor ni se alteró el número o la app Business del teléfono.


## Origen y día de cada reserva

La página clasifica la llegada en una etiqueta general (`anuncio`, `google`, `otro_buscador`, `ia`, `redes`, `doctoralia`, `otro_sitio`, `directo`) y la conserva solo mientras la pestaña está abierta. `google` incluye el buscador, Maps y el perfil. No se guardan direcciones, búsquedas ni identificadores de anuncios. Un valor ausente o alterado queda como `sin_dato` y nunca impide reservar.

El día de la reserva es `attempts.created_at`, que ya existía. Orden de publicación: migración `202612310001_booking_source.sql`, función `agenda`, aviso de privacidad y sitio. Si la migración falta, las citas se confirman igual, sin etiqueta.

Consultas en Supabase, sin datos de pacientes: `select * from booking_private.reservas_por_mes;` y `select * from booking_private.reservas_estadistica;`. Las reservas de prueba también cuentan: hay que descontarlas.

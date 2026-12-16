# Medir reservas confirmadas

## Configuración vigente: medición automática (16 de diciembre de 2026)

Por instrucción expresa de Annie, GTM-MQMHWNXK carga automáticamente en todas las páginas del dominio público, incluidas ambas páginas de gracias. Se retira el aviso y la espera de aceptación. Analytics y medición publicitaria están habilitados; la personalización publicitaria permanece deshabilitada. No se fabrica ni guarda una aceptación del visitante. Se retira el registro antiguo de elección.

La marca temporal de reserva solo se crea después de verificar la respuesta del servidor. `appointment_confirmed` se emite una vez desde `/agendar-cita/gracias/`, sin depender de cookies de aceptación. Visitas directas, recargas, marcas caducadas y respuestas fallidas no producen conversiones. No se envían datos del paciente en el evento. El activador existente de GTM versión 8 se conserva; el cambio de este turno está en el cargador y en el sitio, sin crear conversiones nuevas.

El enlace del pie «Cookies y medición» abre el aviso de privacidad actualizado. Las herramientas pueden utilizar cookies; retirar el banner no significa eliminar las cookies de Google o Microsoft. Las notas que siguen describen el comportamiento histórico y no la configuración vigente.


## Comprobación de la publicación automática (16 de diciembre)

Plugin 1.0.6 y tema 1.5.87 instalados desde `bc35679`; tema guardado como `d8d2fff`. Las 163 páginas públicas usan el cargador v6. En el navegador se observaron GTM-MQMHWNXK, GA4 G-F9YPDKJ64X y Clarity sin interacción previa, en inicio y ambas Gracias. No hay banner ni desbordes a 375 px. Los archivos publicados del cargador, la reserva y la confirmación coinciden con GitHub. Pasan 16 pruebas Node de medición, reservas y protección de cancelaciones.

No se generó una reserva ni se emitió un evento falso para probar conversiones en este turno. La carga comprobada no demuestra atribución a una campaña. Informe: `docs/medicion/2026-12-16-automatica-publicada.json`.

## Hallazgo del 9 de diciembre de 2026

Se inspeccionó en Google Tag Manager la versión pública 7 (3 de diciembre). La etiqueta Google Ads «cita agendada» usa el activador «cita agendada - página de gracias»: vista de página con `Page Path` igual a `/agendar-cita/gracias/`. Ese disparador también cuenta visitas directas y recargas; no demuestra una reserva.

## Código publicado: tema 1.5.73 (10 de diciembre de 2026)

Con cookies aceptadas, después de validar una respuesta confirmada del servidor para el horario seleccionado, `assets/booking.js` guarda una marca temporal en sessionStorage. Contiene solo versión y vencimiento (30 minutos), sin nombre, teléfono, correo, fecha de cita ni referencia privada.

En Gracias, `assets/booking-confirmation.js` emite `appointment_confirmed` una sola vez, únicamente en el dominio público y con consentimiento v2 vigente y aceptado. Consume la marca antes de emitir. Visitas directas sin marca, recargas, respuestas fallidas y consentimiento rechazado no producen el evento. La marca solo se guarda si ya hay consentimiento aceptado al confirmar. Si se retira antes de medir, el evento permanece sin emitir mientras esté rechazado; una marca pendiente y vigente puede medirse al volver a aceptar. Aceptar por primera vez en una visita directa a Gracias no crea una marca ni una conversión. Si el navegador bloquea almacenamiento, la reserva sigue funcionando, pero no se mide esa confirmación.

No se incluyen datos de contacto ni identificadores de Google Calendar en el dataLayer. La marca es un control de navegación y duplicados del cliente, no un comprobante criptográfico de reserva.

## Configuración publicada: GTM versión 8 (10 de diciembre de 2026)

Annie autorizó expresamente que Codex hiciera y publicara esta corrección. Su preferencia habitual de hacer personalmente los cambios de Analytics y GTM sigue vigente para otros cambios.

Se editó **el activador existente**, sin crear otra etiqueta ni otra conversión. Antes de editar, el espacio de trabajo tenía cero cambios pendientes. La versión 8 publicó únicamente este activador modificado:

| Campo | Valor vigente |
| --- | --- |
| Nombre | Reserva confirmada - Gracias |
| Tipo | Evento personalizado |
| Nombre del evento | `appointment_confirmed` |
| Expresión regular | Desactivada |
| Condición adicional conservada | `Page Path` igual a `/agendar-cita/gracias/` |
| Etiqueta que lo utiliza | La etiqueta Google Ads existente «cita agendada» |

Se conservaron el ID y la etiqueta de conversión de Ads y los controles de consentimiento. No se habilitó publicidad personalizada ni detección de datos de usuarios. No se creó una etiqueta GA4 adicional para este evento.

## Verificación real en Tag Assistant

- Visita directa a Gracias, con cookies aceptadas: GA4 y Clarity cargaron; «cita agendada» apareció entre las etiquetas **no activadas**.
- Se confirmó una nueva reserva sintética en el formulario publicado. Google confirmó y abrió Gracias. Tag Assistant recibió `appointment_confirmed` y mostró **«cita agendada — Activado 1 vez»**.
- Se recargó Gracias y se navegó a Cancelar: el total de activaciones de la etiqueta de Ads **continuó en uno**.
- La reserva sintética quedó cancelada desde el enlace del paciente. No quedaron citas de estas pruebas activas.
- Las pruebas automáticas (39) cubren además errores de confirmación, ausencia de marca, caducidad, consentimiento rechazado, vista previa y almacenamiento bloqueado.

Esta prueba comprueba el disparador y su deduplicación. No equivale a una conversión atribuida a una campaña: no se simuló un clic de anuncio ni se envió un identificador publicitario falso.

Los eventos `appointment_click`, `phone_click` y `whatsapp_click` son interacciones de contacto; no tratarlos como prueba de cita confirmada. La atribución a un anuncio requiere tráfico y elegibilidad reales: comprobar el disparador no garantiza que los informes publicitarios atribuyan una conversión.


## Repetición real de la prueba: 16 de diciembre de 2026

Ante una captura con «No se ha encontrado ninguna etiqueta de Google», se abrió una sesión nueva de Tag Assistant en Gracias. Detectó GTM y GA4. Una visita directa no activó «cita agendada». Después se creó una única reserva sintética autorizada: la confirmación del servidor redirigió a Gracias, se recibió `appointment_confirmed` (mensaje 26), la etiqueta de Ads se activó una vez y quedó «Completada». En «Hits enviados» apareció «Cita agendada - Gracias», AW-862102643. La cita se canceló; navegar y recargar Gracias no duplicó esa activación.

La etiqueta general añadida al contenedor como «Google Ads AW-7927664848» corresponde a otro destino y se activa al inicializar, no es la conversión «cita agendada». Debe verificarse a qué destino pertenecen las campañas actuales antes de modificar la etiqueta. No se cambiaron IDs, disparadores ni versiones de GTM durante esta prueba. Informe: `docs/medicion/2026-12-16-prueba-conversion-real.json`.

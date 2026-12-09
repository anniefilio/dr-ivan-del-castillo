# Agenda de citas: estado actual

Actualizado el 9 de diciembre de 2026. El detalle técnico y las pruebas históricas están en [GOOGLE-CALENDAR.md](../services/agenda-supabase/GOOGLE-CALENDAR.md). El seguimiento general está en [ESTADO-DEL-PROYECTO.md](ESTADO-DEL-PROYECTO.md).

## Cómo reserva el paciente

La agenda pública usa el formulario propio del sitio conectado a la función `agenda` de Supabase y a Google Calendar. Sustituyó el calendario incrustado de Google; no reinstalar el embed antiguo ni crear una segunda vía de reserva.

| Dato | Valor |
| --- | --- |
| Horario | Lunes a viernes, 11:00–20:00; última cita a las 19:00 |
| Duración | 60 minutos |
| Anticipación | Mínimo 24 horas; horizonte de 60 días |
| Zona | America/Mexico_City |
| Formulario | Nombre, apellido, correo, teléfono, aviso de privacidad y Turnstile |
| Disponibilidad | Consulta Ivan, Agenda Eleonor, Docplanner y Familia |
| Confirmación | Google envía una invitación de calendario; solo la confirmación validada del servidor abre `/agendar-cita/gracias/` |
| Recordatorio al paciente | No hay un envío propio garantizado 24 horas antes. El recordatorio configurado por API es del organizador; las notificaciones del invitado dependen de Google y de su configuración |

El formulario abre el próximo día hábil con horarios. Su implementación está en `assets/booking.js` y `assets/booking-core.js`; el endpoint y las opciones públicas se declaran en `agendar-cita/index.html`. El tema normaliza las rutas al publicar en WordPress.

## Cancelaciones y sincronización

- El doctor puede borrar el evento desde Google Calendar y enviar la cancelación a los invitados. Al consultar disponibilidad, el servidor confirma la eliminación en Google y libera el bloqueo correspondiente de la aplicación.
- El paciente puede usar «Cancelar mi cita» en la invitación. Abrir el enlace no cancela: requiere confirmación y Turnstile.
- Rechazar una invitación no equivale a cancelar. Si otro evento ocupa ese horario en cualquiera de los cuatro calendarios, permanece bloqueado.
- Doctoralia se conecta mediante info@ desde el 3 de diciembre; consulta Ivan y escribe en Docplanner. No cambiar esa integración como parte de una actualización del sitio.
- Las credenciales de la agenda usan info@, pero los calendarios siguen perteneciendo a la cuenta personal del doctor. No cerrar esa cuenta mientras no se complete la migración.

## Avisos, privacidad y medición

La invitación no garantiza recepción de correo: la prueba real documentada del 1 de diciembre confirmó invitación y cancelación en el buzón del consultorio. La prueba del 3 de diciembre comprobó bloqueos y liberación en web y Doctoralia. Las verificaciones del 9 de diciembre no crearon citas ni enviaron mensajes.

WhatsApp automático fue descartado por Annie. No se contrató proveedor ni se cambió el número o la aplicación Business del teléfono.

Analytics y Clarity se cargan exclusivamente mediante GTM después de aceptar cookies. Un clic en Agendar o una visita directa a Gracias no demuestra una reserva confirmada. La configuración y atribución final de conversiones deben verificarse en GTM/GA4/Ads con Annie; no se modifican por una revisión del sitio.

# Medir reservas confirmadas

## Hallazgo del 9 de diciembre de 2026

Se inspeccionó en Google Tag Manager la versión pública 7 (3 de diciembre). La etiqueta Google Ads «cita agendada» usa el activador «cita agendada - página de gracias»: vista de página con `Page Path` igual a `/agendar-cita/gracias/`. Ese disparador también cuenta visitas directas y recargas; no demuestra una reserva.

## Cambio preparado en el sitio

Con cookies aceptadas, después de validar una respuesta confirmada del servidor para el horario seleccionado, `assets/booking.js` guarda una marca temporal en sessionStorage. Contiene solo versión y vencimiento (30 minutos), sin nombre, teléfono, correo, fecha de cita ni referencia privada.

En Gracias, `assets/booking-confirmation.js` emite `appointment_confirmed` una sola vez, únicamente en el dominio público y con consentimiento v2 vigente y aceptado. Consume la marca antes de emitir. Visitas directas sin marca, recargas, respuestas fallidas y consentimiento rechazado no producen el evento. La marca solo se guarda si ya hay consentimiento aceptado al confirmar. Si se retira antes de medir, el evento permanece sin emitir mientras esté rechazado; una marca pendiente y vigente puede medirse al volver a aceptar. Aceptar por primera vez en una visita directa a Gracias no crea una marca ni una conversión. Si el navegador bloquea almacenamiento, la reserva sigue funcionando, pero no se mide esa confirmación.

No se incluyen datos de contacto ni identificadores de Google Calendar en el dataLayer. La marca es un control de navegación y duplicados del cliente, no un comprobante criptográfico de reserva.

## Cambio concreto pendiente en GTM

Annie pidió hacer personalmente los cambios de Analytics y GTM; por eso inspeccionar no autoriza a modificarlos.

1. Crear un activador de tipo **Evento personalizado**, nombre de evento exacto `appointment_confirmed`, sin expresiones regulares. Nombre sugerido: «Reserva confirmada - consentimiento aceptado».
2. En la etiqueta Google Ads existente «cita agendada», sustituir el activador de vista de Gracias por el evento nuevo. No crear una segunda etiqueta de Ads ni dejar los dos activadores conectados.
3. Conservar el ID de conversión, etiqueta de conversión y controles de consentimiento existentes. No activar publicidad personalizada ni detección de datos de usuarios.
4. Revisar en Vista previa: visita directa a Gracias = no dispara; recarga = no dispara; reserva real confirmada con cookies aceptadas = una vez; cookies rechazadas = no carga GTM ni dispara Ads.
5. Publicar con una descripción que indique que la conversión depende de la confirmación validada. El cambio del sitio por sí solo no corrige la etiqueta pública antigua.

Los eventos `appointment_click`, `phone_click` y `whatsapp_click` son interacciones de contacto; no tratarlos como prueba de cita confirmada. La atribución a un anuncio requiere tráfico y elegibilidad reales: comprobar el disparador no garantiza que los informes publicitarios atribuyan una conversión.

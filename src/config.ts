// Datos de contacto de MVC Tech en un solo lugar.
// Cuando llegue la línea nueva de WhatsApp, cambia solo WHATSAPP_NUMBER (formato 57XXXXXXXXXX).
export const WHATSAPP_NUMBER = '573146213391';
export const EMAIL = 'juan.moreno@mvcpopayan.cloud';
export const CITY = 'Popayán, Cauca';
export const HOURS = 'Lunes a sábado, 8:00 a. m. a 6:00 p. m.';

export const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const WA_VISITA = waLink('Hola MVC Tech, quiero agendar la visita de diagnóstico gratis para mi negocio.');

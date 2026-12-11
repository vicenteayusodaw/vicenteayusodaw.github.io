// Introduce aquí tu endpoint de Formspree para activar el envío real.
// Ejemplo de formato: https://formspree.io/f/TU_ID
const ENDPOINT = '';
const formulario = document.querySelector('#formulario-contacto');
const mensaje = document.querySelector('#mensaje-form');
const borrador = document.querySelector('#borrador');
const texto = document.querySelector('#texto-borrador');
const copiar = document.querySelector('#copiar');
const enviar = formulario.querySelector('button[type="submit"]');

formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const datos = new FormData(formulario);
  mensaje.dataset.tipo = '';
  if (!ENDPOINT) {
    texto.value = `Nombre: ${datos.get('nombre')}\nCorreo: ${datos.get('email')}\nAsunto: ${datos.get('asunto')}\n\n${datos.get('mensaje')}`;
    borrador.hidden = false;
    mensaje.textContent = 'El envío aún no está configurado. Puedes copiar el mensaje; no se ha enviado ningún dato.';
    return;
  }
  enviar.disabled = true;
  enviar.textContent = 'Enviando…';
  try {
    const respuesta = await fetch(ENDPOINT, {method: 'POST', body: datos, headers: {Accept: 'application/json'}});
    if (!respuesta.ok) throw new Error('Error de envío');
    mensaje.dataset.tipo = 'ok';
    mensaje.textContent = 'Tu mensaje se ha enviado correctamente.';
    formulario.reset();
    borrador.hidden = true;
  } catch (error) {
    mensaje.dataset.tipo = 'error';
    mensaje.textContent = 'No se ha podido enviar. Revisa tu conexión e inténtalo de nuevo.';
  } finally {
    enviar.disabled = false;
    enviar.textContent = 'Enviar mensaje';
  }
});
copiar.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(texto.value);
    mensaje.textContent = 'Mensaje copiado. No se ha enviado.';
  } catch (error) {
    texto.focus();
    texto.select();
    mensaje.textContent = 'Selecciona y copia el texto manualmente.';
  }
});

const formulario = document.querySelector('form');
const aviso = formulario.querySelector('[role=status]');
const boton = formulario.querySelector('button');
formulario.addEventListener('submit', async evento => {
  evento.preventDefault();
  if (boton.disabled) return;
  for (const campo of formulario.querySelectorAll('input,textarea')) {
    if (!campo.value.trim()) {
      campo.focus();
      aviso.textContent = 'Completa el campo sin dejarlo solo con espacios.';
      return;
    }
  }
  const datos = new FormData(formulario);
  boton.disabled = true;
  boton.textContent = 'Enviando…';
  aviso.textContent = '';
  const control = new AbortController();
  const limite = setTimeout(() => control.abort(), 20000);
  try {
    const respuesta = await fetch(formulario.action, {
      method: 'POST', headers: { Accept: 'application/json' },
      body: datos, signal: control.signal
    });
    if (!respuesta.ok) throw new Error();
    const resultado = await respuesta.json();
    if (resultado.errors || resultado.ok === false) throw new Error();
    formulario.reset();
    aviso.textContent = '¡Gracias! Tu mensaje se ha enviado.';
  } catch {
    aviso.textContent = 'No se ha podido confirmar el envío. Puedes volver a intentarlo o escribirme por correo.';
  } finally {
    clearTimeout(limite);
    boton.disabled = false;
    boton.textContent = 'Enviar mensaje ↗';
  }
});

const root = document.documentElement;
const sistema = window.matchMedia('(prefers-color-scheme: dark)');
let tema;
try { tema = localStorage.getItem('portfolio-tema'); } catch {}
root.dataset.tema = tema || (sistema.matches ? 'oscuro' : 'claro');

document.addEventListener('DOMContentLoaded', () => {
  const boton = document.querySelector('#theme');
  function actualizar() {
    const siguiente = root.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
    boton.querySelector('span').textContent = 'Modo ' + siguiente;
    boton.setAttribute('aria-label', 'Cambiar a modo ' + siguiente);
  }
  actualizar();
  boton.hidden = false;
  boton.onclick = () => {
    tema = root.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
    root.dataset.tema = tema;
    try { localStorage.setItem('portfolio-tema', tema); } catch {}
    actualizar();
  };
  sistema.addEventListener('change', () => {
    if (tema) return;
    root.dataset.tema = sistema.matches ? 'oscuro' : 'claro';
    actualizar();
  });
});

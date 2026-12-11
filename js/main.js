// Menú de navegación en pantallas pequeñas.
const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');
if (menu && nav) {
  menu.addEventListener('click', () => {
    const abierto = nav.classList.toggle('abierto');
    menu.setAttribute('aria-expanded', String(abierto));
    menu.textContent = abierto ? '×' : '☰';
  });
  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && nav.classList.contains('abierto')) {
      nav.classList.remove('abierto');
      menu.setAttribute('aria-expanded', 'false');
      menu.textContent = '☰';
      menu.focus();
    }
  });
}

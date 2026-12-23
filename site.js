// Videos: so carregam em tela grande e sem economia de dados ou de movimento
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const poupar = calmo || (navigator.connection && navigator.connection.saveData) || innerWidth < 760;
let pausado = false;

document.querySelectorAll('video[data-src]').forEach((v) => {
  if (poupar) return;
  v.src = v.dataset.src;
  v.play().catch(() => {});
  v.parentElement.closest('.proj-capa').classList.add('com-video');
});
document.querySelectorAll('.pausa').forEach((b) => b.addEventListener('click', () => {
  pausado = !pausado;
  b.classList.toggle('parado', pausado);
  b.setAttribute('aria-label', pausado ? b.dataset.tocar : b.dataset.pausar);
  b.parentElement.querySelectorAll('video').forEach((v) => (pausado ? v.pause() : v.play()));
}));

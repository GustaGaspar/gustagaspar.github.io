// Videos: so carregam em tela grande e sem economia de dados ou de movimento
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const poupar = calmo || (navigator.connection && navigator.connection.saveData) || innerWidth < 760;
let pausado = false;

document.querySelectorAll('video[data-src]').forEach((v) => {
  if (poupar) return;
  v.src = v.dataset.src;
  v.play().catch(() => {});
  v.parentElement.closest('.palco, .proj-capa').classList.add('com-video');
});
document.querySelectorAll('.pausa').forEach((b) => b.addEventListener('click', () => {
  pausado = !pausado;
  b.classList.toggle('parado', pausado);
  b.setAttribute('aria-label', pausado ? b.dataset.tocar : b.dataset.pausar);
  b.parentElement.querySelectorAll('video').forEach((v) => (pausado ? v.pause() : v.play()));
}));

// Palco: escolher um projeto troca o fundo e o texto
const palco = document.querySelector('.palco');
if (palco) {
  const botoes = [...palco.querySelectorAll('.estante button')];
  const fundo = (slug) => palco.querySelector(`.fundo[data-slug="${slug}"]`);
  const carregar = (slug) => {
    const img = fundo(slug).querySelector('img[data-src]');
    if (img && !img.src) img.src = img.dataset.src;
    return img && !img.complete ? img.decode().catch(() => {}) : Promise.resolve();
  };
  let atual = botoes[0].dataset.slug;

  const mostrar = async (b) => {
    const slug = b.dataset.slug;
    if (slug === atual) return;
    atual = slug;
    botoes.forEach((x) => x.setAttribute('aria-pressed', x === b));
    palco.style.setProperty('--cor', b.dataset.cor);
    palco.querySelectorAll('.legenda .item').forEach((x) => { x.hidden = x.dataset.slug !== slug; });
    const estante = b.parentElement;
    estante.scrollTo({ left: b.offsetLeft - estante.clientWidth / 2 + b.offsetWidth / 2, behavior: calmo ? 'auto' : 'smooth' });
    await carregar(slug);
    if (atual !== slug) return; // trocou de novo enquanto a imagem carregava
    palco.querySelectorAll('.fundo').forEach((f) => f.classList.toggle('ativo', f.dataset.slug === slug));
    const v = palco.querySelector('video[src]');
    const temVideo = !!v && !!fundo(slug).querySelector('video');
    palco.classList.toggle('com-video', temVideo);
    if (v) { if (temVideo && !pausado) v.play().catch(() => {}); else v.pause(); }
  };

  botoes.forEach((b, n) => {
    b.addEventListener('click', () => mostrar(b));
    b.addEventListener('pointerenter', () => carregar(b.dataset.slug));
    b.addEventListener('keydown', (e) => {
      const passo = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!passo) return;
      e.preventDefault();
      const alvo = botoes[(n + passo + botoes.length) % botoes.length];
      alvo.focus({ preventScroll: true });
      mostrar(alvo);
    });
  });
}

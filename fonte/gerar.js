// Gera as paginas do portfolio (portugues na raiz, ingles em /en/).
// Uso: node fonte/gerar.js
const fs = require('fs');
const path = require('path');
const { projetos, experiencia, ferramentas, contato } = require('./dados');

const RAIZ = path.join(__dirname, '..');
const SITE = 'https://gustagaspar.github.io';
const v = Date.now().toString(36); // evita cache antigo de CSS e JS

const T = {
  titulo: ['Gustavo Aguiar, desenvolvedor de jogos e aplicativos', 'Gustavo Aguiar, game and app developer'],
  desc: ['Portfólio de Gustavo Aguiar: jogos na Steam e no navegador, aplicativos e sistemas web.', 'Portfolio of Gustavo Aguiar: games on Steam and in the browser, apps and web systems.'],
  pular: ['Pular para o conteúdo', 'Skip to content'],
  projetos: ['Projetos', 'Projects'], experiencia: ['Experiência', 'Experience'], contato: ['Contato', 'Contact'],
  h1: ['Eu crio jogos e aplicativos, da ideia à publicação.', 'I make games and apps, from idea to release.'],
  sub: ['Sou Gustavo Aguiar, desenvolvedor em Salvador, Bahia. Aberto a vagas e projetos.', 'I’m Gustavo Aguiar, a developer in Salvador, Brazil. Open to jobs and projects.'],
  escolha: ['Escolha um projeto', 'Choose a project'],
  verProjeto: ['Ver projeto', 'View project'],
  pausar: ['Pausar vídeo', 'Pause video'], tocar: ['Tocar vídeo', 'Play video'],
  apps: ['Aplicativos e sistemas', 'Apps and systems'],
  web: ['Jogue agora, no navegador', 'Play now in the browser'],
  mods: ['Mods vendidos para servidores', 'Mods sold to servers'],
  andamento: ['Também na bancada', 'Also on the bench'],
  como: ['Como foi feito', 'How it was made'],
  ferramentas: ['Ferramentas', 'Tools'],
  conversar: ['Tem uma vaga ou um projeto? Vamos conversar.', 'Have a job or a project? Let’s talk.'],
  rapido: ['Chamar no WhatsApp', 'Message me on WhatsApp'],
  proximo: ['Próximo projeto', 'Next project'],
  todos: ['Todos os projetos', 'All projects'],
  imagens: ['Imagens', 'Images'],
  novaAba: ['abre em nova aba', 'opens in a new tab'],
};

const seta = '<svg class="seta" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

function gerar(i) {
  const t = (x) => (Array.isArray(x) ? x[i] : x);
  const L = (k) => T[k][i];
  const base = i ? '/en/' : '/';
  const pasta = i ? 'projects' : 'projetos';
  const url = (p) => `${base}${pasta}/${p.slug}/`;
  const fora = `target="_blank" rel="noopener"`;

  const img = (nome, alt, sizes, extra = 'loading="lazy"') =>
    `<img src="/midia/${nome}-800.webp" srcset="/midia/${nome}-800.webp 800w, /midia/${nome}-1600.webp 1600w" sizes="${sizes}" width="1600" height="900" alt="${alt}" ${extra}>`;
  const conversa = () => `<div class="conversa" aria-hidden="true">${[
    ['Oi! Vocês abrem sábado?', 'Hi! Are you open on Saturday?'],
    ['Abrimos sim, das 8h às 12h. Quer agendar um horário?', 'Yes, from 8 am to noon. Would you like to book a time?'],
    ['Quero!', 'Yes, please!'],
  ].map((m, n) => `<span class="${n % 2 ? 'dele' : ''}">${t(m)}</span>`).join('')}</div>`;
  const capa = (p, sizes, extra) => (p.conversa ? conversa() : img(p.capa, '', sizes, extra));

  const pagina = ({ titulo, desc, caminho, outro, og, corpo, classe }) => `<!DOCTYPE html>
<html lang="${i ? 'en' : 'pt-BR'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titulo}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${SITE}${caminho}">
<link rel="alternate" hreflang="pt-BR" href="${SITE}${i ? outro : caminho}">
<link rel="alternate" hreflang="en" href="${SITE}${i ? caminho : outro}">
<meta property="og:type" content="website">
<meta property="og:title" content="${titulo}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${SITE}${caminho}">
<meta property="og:image" content="${SITE}/midia/${og}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: 'Gustavo Aguiar', url: SITE, jobTitle: i ? 'Game and app developer' : 'Desenvolvedor de jogos e aplicativos', address: 'Salvador, Bahia', sameAs: [contato.linkedin, contato.github] })}</script>
<link rel="icon" href="/midia/icone.svg" type="image/svg+xml">
<link rel="preload" href="/fontes/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/estilo.css?v=${v}">
<script>document.documentElement.classList.add('js')</script>
<script src="/site.js?v=${v}" defer></script>
</head>
<body class="${classe}">
<a class="pular" href="#conteudo">${L('pular')}</a>
<header class="topo">
  <a class="marca" href="${base}">Gustavo Aguiar</a>
  <nav aria-label="${i ? 'Main' : 'Principal'}">
    <a href="${base}#projetos">${L('projetos')}</a>
    <a href="${base}#experiencia">${L('experiencia')}</a>
    <a href="#contato">${L('contato')}</a>
    <a class="lingua" aria-label="${i ? 'Português' : 'English'}" href="${outro}" lang="${i ? 'pt-BR' : 'en'}" hreflang="${i ? 'pt-BR' : 'en'}"><span class="longo">${i ? 'Português' : 'English'}</span><span class="curto" aria-hidden="true">${i ? 'PT' : 'EN'}</span></a>
  </nav>
</header>
<main id="conteudo">
${corpo}
</main>
<footer class="rodape largura"><span>© 2026 Gustavo Aguiar</span><a href="${contato.github}" ${fora}>GitHub</a></footer>
</body>
</html>
`;

  // ---------- pagina inicial ----------
  const P = Object.fromEntries(projetos.map((p) => [p.slug, p]));
  const noPalco = projetos.filter((p) => !p.conversa && !p.semPalco);

  const palco = `<section class="palco" style="--cor:${P.boombots.cor}" aria-label="${L('projetos')}">
  <div class="fundos" aria-hidden="true">
    ${noPalco.map((p, n) => `<div class="fundo${n ? '' : ' ativo'}" data-slug="${p.slug}">${p.video
      ? `<video muted loop playsinline preload="none" poster="/midia/${p.poster}" data-src="/midia/${p.video}"></video>`
      : `<img class="${p.palco ? 'direita' : ''}" data-src="/midia/${p.palco || `${p.capa}-1600`}.webp" alt="">`}</div>`).join('\n    ')}
  </div>
  <div class="palco-texto largura">
    <h1>${L('h1')}</h1>
    <p>${L('sub')}</p>
  </div>
  <div class="palco-base largura">
    <div class="legenda" aria-live="polite">
      ${noPalco.map((p, n) => `<div class="item${n ? '' : ' ativo'}" data-slug="${p.slug}"${n ? ' hidden' : ''}>
        <h2>${t(p.nome)}</h2><p>${t(p.resumo)}</p>
        <div class="acoes"><a class="botao" href="${url(p)}">${L('verProjeto')}</a>${p.link ? `<a class="texto" href="${p.link}" ${fora}>${t(p.acao)}${seta}</a>` : `<span class="texto">${t(p.situacao)}</span>`}</div>
      </div>`).join('\n      ')}
    </div>
    <div class="estante" role="group" aria-label="${L('escolha')}">
      ${noPalco.map((p, n) => `<button type="button" data-slug="${p.slug}" data-cor="${p.cor}" aria-pressed="${!n}" aria-label="${t(p.nome)}"><img src="/midia/${p.capa}-800.webp" width="160" height="90" alt=""></button>`).join('\n      ')}
    </div>
  </div>
  <button class="pausa" type="button" data-pausar="${L('pausar')}" data-tocar="${L('tocar')}" aria-label="${L('pausar')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p" d="M8 5v14M16 5v14"/><path class="t" d="M8 5l11 7-11 7z"/></svg></button>
</section>`;

  const cartao = (p, sizes, classe = '') => `<article class="cartao ${classe}" style="--cor:${p.cor}">
      <a class="capa" href="${url(p)}" tabindex="-1" aria-hidden="true">${capa(p, sizes)}</a>
      <div class="cartao-texto">
        <h3><a href="${url(p)}">${t(p.nome)}</a></h3>
        <p>${t(p.resumo)}</p>
        <div class="linha">${p.link ? `<a class="texto" href="${p.link}" ${fora} aria-label="${t(p.acao)}: ${t(p.nome)} (${L('novaAba')})">${t(p.acao)}${seta}</a>` : ''}<span class="situacao">${t(p.situacao)}</span></div>
      </div>
    </article>`;

  const bb = P.boombots;
  const inicio = `${palco}
<div id="projetos">
<section class="destaque" style="--cor:${bb.cor}">
  <div class="largura destaque-grade">
    <div class="destaque-texto">
      <h2>${bb.nome}</h2>
      <p>${t(bb.texto[0][1])}</p>
      <dl>${[['16', ['arenas', 'arenas']], ['8', ['jogadores online', 'players online']], ['33', ['conquistas', 'achievements']]].map(([n, r]) => `<div><dt>${t(r)}</dt><dd>${n}</dd></div>`).join('')}</dl>
      <div class="acoes"><a class="botao" href="${bb.link}" ${fora}>${t(bb.acao)}</a><a class="texto" href="${url(bb)}">${L('como')}</a></div>
    </div>
    <div class="mosaico">${['boombots-1', 'boombots-2', 'boombots-3', 'boombots-4'].map((n, k) => img(n, t(bb.galeria.find((g) => g[0] === n)[1]), k ? '(max-width:900px) 33vw, 20vw' : '(max-width:900px) 100vw, 60vw')).join('')}</div>
  </div>
</section>
<section class="largura bloco">
  <h2>${L('apps')}</h2>
  <div class="grade dois">${cartao(P.digitalmat, '(max-width:760px) 100vw, 50vw')}${cartao(P['e-guia'], '(max-width:760px) 100vw, 50vw')}</div>
</section>
<section class="largura bloco">
  <h2>${L('web')}</h2>
  <div class="grade tres">${['hexastra', 'quilate', 'masmorrada'].map((s) => cartao(P[s], '(max-width:760px) 100vw, 33vw')).join('')}</div>
</section>
<section class="largura bloco">
  <h2>${L('mods')}</h2>
  <div class="larga">${cartao(P['sk-mods'], '(max-width:760px) 100vw, 60vw')}</div>
</section>
<section class="largura bloco">
  <h2>${L('andamento')}</h2>
  <div class="grade desigual">${cartao(P['mission-47'], '(max-width:760px) 100vw, 60vw')}${cartao(P['assistente-whatsapp'], '')}</div>
</section>
</div>
<section class="largura bloco" id="experiencia">
  <h2>${L('experiencia')}</h2>
  <div class="percurso">
    <ol>${experiencia.map((e) => `<li><span class="quando">${t(e[0])}</span><div><h3>${t(e[1])}</h3><p class="onde">${t(e[2])}</p><p>${t(e[3])}</p></div></li>`).join('')}</ol>
    <div><h3>${L('ferramentas')}</h3><dl class="ficha">${ferramentas.map((f) => `<div><dt>${t(f[0])}</dt><dd>${f[1]}</dd></div>`).join('')}</dl></div>
  </div>
</section>
${blocoContato()}`;

  function blocoContato() {
    return `<section class="contato" id="contato"><div class="largura">
  <h2>${L('conversar')}</h2>
  <div class="acoes"><a class="botao" href="${t(contato.whatsapp)}" ${fora}>${L('rapido')}</a><a class="texto" href="${contato.linkedin}" ${fora}>LinkedIn${seta}</a><a class="texto" href="${contato.github}" ${fora}>GitHub${seta}</a></div>
</div></section>`;
  }

  gravar(`${base}index.html`, pagina({ titulo: L('titulo'), desc: L('desc'), caminho: base, outro: i ? '/' : '/en/', og: 'og.jpg', corpo: inicio, classe: 'inicio' }));

  // ---------- pagina de cada projeto ----------
  projetos.forEach((p, n) => {
    const prox = projetos[(n + 1) % projetos.length];
    const outro = i ? `/projetos/${p.slug}/` : `/en/projects/${p.slug}/`;
    const topo = p.video
      ? `<video muted loop playsinline preload="none" poster="/midia/${p.poster}" data-src="/midia/${p.video}"></video><button class="pausa" type="button" data-pausar="${L('pausar')}" data-tocar="${L('tocar')}" aria-label="${L('pausar')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p" d="M8 5v14M16 5v14"/><path class="t" d="M8 5l11 7-11 7z"/></svg></button>`
      : capa(p, '100vw', 'fetchpriority="high"');
    const corpo = `<article style="--cor:${p.cor}">
  <header class="largura proj-topo">
    <h1>${t(p.nome)}</h1>
    <div><p>${t(p.resumo)}</p>
    <div class="acoes">${p.link ? `<a class="botao" href="${p.link}" ${fora}>${t(p.acao)}</a>` : ''}<span class="situacao">${t(p.situacao)}</span></div></div>
  </header>
  <div class="largura"><div class="proj-capa">${topo}</div></div>
  <div class="largura proj-corpo">
    <dl class="ficha">${p.ficha.map((f) => `<div><dt>${t(f[0])}</dt><dd>${t(f[1])}</dd></div>`).join('')}</dl>
    <div class="proj-texto">${p.texto.map((s) => `<section><h2>${t(s[0])}</h2><p>${t(s[1])}</p></section>`).join('')}</div>
  </div>
  ${p.galeria && p.galeria.length ? `<section class="largura galeria g${Math.min(p.galeria.length, 4)}" aria-label="${L('imagens')}">${p.galeria.map((g) => `<figure>${img(g[0], t(g[1]), '(max-width:760px) 100vw, 50vw')}<figcaption>${t(g[1])}</figcaption></figure>`).join('')}</section>` : ''}
  ${p.celulares ? `<section class="celulares" aria-label="${L('imagens')}"><div class="largura">${p.celulares.map((g) => `<figure><img src="/midia/${g[0]}.webp" width="560" height="1160" alt="${t(g[1])}" loading="lazy"><figcaption>${t(g[1])}</figcaption></figure>`).join('')}</div></section>` : ''}
  ${p.nota ? `<p class="largura nota">${t(p.nota)}</p>` : ''}
</article>
<nav class="largura proximo" style="--cor:${prox.cor}" aria-label="${L('proximo')}">
  <a href="${url(prox)}"><span>${L('proximo')}</span><strong>${t(prox.nome)}</strong></a>
  <a class="texto" href="${base}#projetos">${L('todos')}</a>
</nav>
${blocoContato()}`;
    gravar(`${url(p)}index.html`, pagina({ titulo: `${t(p.nome)} | Gustavo Aguiar`, desc: t(p.resumo), caminho: url(p), outro, og: p.conversa ? 'og.jpg' : `og-${p.slug}.jpg`, corpo, classe: 'projeto' }));
  });
}

function gravar(rel, html) {
  const alvo = path.join(RAIZ, rel);
  fs.mkdirSync(path.dirname(alvo), { recursive: true });
  fs.writeFileSync(alvo, html);
}

gerar(0);
gerar(1);
fs.writeFileSync(path.join(RAIZ, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(RAIZ, '404.html'), `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Página não encontrada | Gustavo Aguiar</title><link rel="icon" href="/midia/icone.svg"><link rel="stylesheet" href="/estilo.css?v=${v}"></head>
<body class="projeto"><header class="topo"><a class="marca" href="/">Gustavo Aguiar</a></header><main class="largura" style="padding:12vh 0"><h1 style="font-size:clamp(36px,6vw,80px)">Esta página não existe.</h1><p style="margin:20px 0 28px">O endereço pode ter mudado. Os projetos estão todos na página inicial.</p><a class="botao" href="/#projetos">Ver projetos</a></main></body></html>
`);
const urls = ['/', '/en/', ...projetos.flatMap((p) => [`/projetos/${p.slug}/`, `/en/projects/${p.slug}/`])];
fs.writeFileSync(path.join(RAIZ, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(urls.length, 'paginas');

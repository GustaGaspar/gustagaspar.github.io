// Gera as paginas do portfolio (portugues na raiz, ingles em /en/).
// Uso: node fonte/gerar.js
const fs = require('fs');
const path = require('path');
const { projetos, servicos, etapas, experiencia, ferramentas, contato } = require('./dados');

const RAIZ = path.join(__dirname, '..');
const SITE = 'https://gustagaspar.github.io';
const v = Date.now().toString(36); // evita cache antigo de CSS e JS

const T = {
  titulo: ['Gustavo Aguiar, desenvolvedor de aplicativos, sistemas e jogos', 'Gustavo Aguiar, app, system and game developer'],
  desc: ['Aplicativos, sistemas, automação e jogos sob medida. Veja os projetos de Gustavo Aguiar e peça uma proposta.', 'Custom apps, systems, automation and games. See Gustavo Aguiar’s projects and ask for a proposal.'],
  pular: ['Pular para o conteúdo', 'Skip to content'],
  projetos: ['Projetos', 'Projects'], experiencia: ['Experiência', 'Experience'], contato: ['Contato', 'Contact'],
  servicos: ['Serviços', 'Services'], carreira: ['Para empresas', 'Hire me'],
  frase: ['Crio aplicativos, sistemas e jogos sob medida, do primeiro rascunho até a publicação.', 'I build custom apps, systems and games, from first sketch to release.'],
  sub: ['Desenvolvedor em Salvador, Bahia. Atendo clientes e também estou aberto a vagas.', 'Developer in Salvador, Brazil. Working with clients and also open to jobs.'],
  orcamento: ['Falar sobre um projeto', 'Talk about a project'],
  verProjetos: ['Ver projetos', 'See projects'],
  faco: ['O que posso fazer por você', 'What I can do for you'],
  exemplos: ['Já fiz', 'Examples'],
  passos: ['Como a gente trabalha', 'How we work together'],
  jogos: ['Jogos', 'Games'],
  dev: ['Procura um dev para a sua equipe?', 'Looking for a developer for your team?'],
  devTexto: ['Trabalho do banco de dados à tela e cuido da publicação. Também passei quase quatro anos em suporte de TI, então sei ouvir quem usa o sistema.', 'I work from database to interface and handle releases. I also spent almost four years in IT support, so I know how to listen to the people who use the system.'],
  cv: ['Baixar currículo (PDF)', 'Download résumé (PDF)'],
  vaga: ['Falar sobre uma vaga', 'Talk about a job'],
  verProjeto: ['Ver projeto', 'View project'],
  pausar: ['Pausar vídeo', 'Pause video'], tocar: ['Tocar vídeo', 'Play video'],
  apps: ['Aplicativos e sistemas', 'Apps and systems'],
  web: ['Jogos para abrir agora no navegador', 'Games you can open in the browser now'],
  mods: ['Mods vendidos para servidores', 'Mods sold to servers'],
  como: ['Como foi feito', 'How it was made'],
  ferramentas: ['Ferramentas', 'Tools'],
  conversar: ['Me conta o que você precisa.', 'Tell me what you need.'],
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
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: 'Gustavo Aguiar', url: SITE, jobTitle: i ? 'App, system and game developer' : 'Desenvolvedor de aplicativos, sistemas e jogos', address: 'Salvador, Bahia', sameAs: [contato.linkedin, contato.github] })}</script>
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
    <a class="extra" href="${base}#servicos">${L('servicos')}</a>
    <a href="${base}#projetos">${L('projetos')}</a>
    <a class="extra" href="${base}#empresas">${L('carreira')}</a>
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
  const cv = i ? '/gustavo-aguiar-resume.pdf' : '/gustavo-aguiar-curriculo.pdf';

  const peca = (slug, classe, miolo) => `<a class="${classe}" href="${url(P[slug])}" aria-label="${t(P[slug].nome)}">${miolo}</a>`;
  const abertura = `<section class="abertura">
  <div class="brisa" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  <div class="largura">
    <h1>Gustavo Aguiar</h1>
    <div class="abertura-texto">
      <p class="frase">${L('frase')}</p>
      <div><p>${L('sub')}</p>
      <div class="acoes"><a class="botao" href="${t(contato.whatsapp)}" ${fora}>${L('orcamento')}</a><a class="texto" href="#projetos">${L('verProjetos')}</a></div></div>
    </div>
    <div class="vitrine">
      ${peca('digitalmat', 'v1', img('digitalmat-2', '', '(max-width:760px) 100vw, 55vw', 'fetchpriority="high"'))}
      ${peca('e-guia', 'v2', '<img src="/midia/eguia-c1.webp" width="560" height="1160" alt="">')}
      ${peca('boombots', 'v3', img('boombots-3', '', '(max-width:760px) 60vw, 30vw', ''))}
      ${peca('quilate', 'v4', img('quilate-2', '', '(max-width:760px) 60vw, 30vw', ''))}
    </div>
  </div>
</section>`;

  const cartao = (p, sizes, classe = '') => `<article class="cartao ${classe}" style="--cor:${p.cor}">
      <a class="capa" href="${url(p)}" tabindex="-1" aria-hidden="true">${capa(p, sizes)}</a>
      <div class="cartao-texto">
        <h3><a href="${url(p)}">${t(p.nome)}</a></h3>
        <p>${t(p.caso || p.resumo)}</p>
        <div class="linha">${p.link ? `<a class="texto" href="${p.link}" ${fora} aria-label="${t(p.acao)}: ${t(p.nome)} (${L('novaAba')})">${t(p.acao)}${seta}</a>` : ''}<span class="situacao">${t(p.situacao)}</span></div>
      </div>
    </article>`;

  const meia = '(max-width:760px) 100vw, 50vw';
  const inicio = `${abertura}
<section class="largura bloco" id="servicos">
  <h2>${L('faco')}</h2>
  <div class="servicos">${servicos.map((s) => `<div><h3>${t(s[0])}</h3><p>${t(s[1])}</p><p class="exemplos">${L('exemplos')}: ${s[2].map((x) => `<a href="${url(P[x])}">${t(P[x].nome)}</a>`).join(', ')}</p></div>`).join('')}</div>
</section>
<div id="projetos">
<section class="largura bloco">
  <h2>${L('apps')}</h2>
  <div class="grade dois">${cartao(P.digitalmat, meia)}${cartao(P['e-guia'], meia)}</div>
  <div class="larga inversa">${cartao(P['assistente-whatsapp'], '')}</div>
</section>
<section class="largura bloco">
  <h2>${L('jogos')}</h2>
  <div class="grade dois">${cartao(P.boombots, meia)}${cartao(P['mission-47'], meia)}</div>
</section>
<section class="largura bloco">
  <h2>${L('web')}</h2>
  <div class="grade tres">${['hexastra', 'quilate', 'masmorrada'].map((s) => cartao(P[s], '(max-width:760px) 100vw, 33vw')).join('')}</div>
</section>
<section class="largura bloco">
  <h2>${L('mods')}</h2>
  <div class="larga">${cartao(P['sk-mods'], '(max-width:760px) 100vw, 60vw')}</div>
</section>
</div>
<section class="passos"><div class="largura">
  <h2>${L('passos')}</h2>
  <ol>${etapas.map((e, n) => `<li><span aria-hidden="true">${n + 1}</span><h3>${t(e[0])}</h3><p>${t(e[1])}</p></li>`).join('')}</ol>
</div></section>
<section class="largura bloco" id="empresas">
  <div class="dev"><h2>${L('dev')}</h2>
    <div><p>${L('devTexto')}</p><div class="acoes"><a class="botao" href="${cv}" download>${L('cv')}</a><a class="texto" href="${t(contato.vaga)}" ${fora}>${L('vaga')}${seta}</a></div></div></div>
  <div class="percurso">
    <ol>${experiencia.map((e) => `<li><span class="quando">${t(e[0])}</span><div><h3>${t(e[1])}</h3><p class="onde">${t(e[2])}</p><p>${t(e[3])}</p></div></li>`).join('')}</ol>
    <div><h3>${L('ferramentas')}</h3><dl class="ficha">${ferramentas.map((f) => `<div><dt>${t(f[0])}</dt><dd>${f[1]}</dd></div>`).join('')}</dl></div>
  </div>
</section>
${blocoContato()}`;

  function blocoContato() {
    return `<section class="contato" id="contato"><div class="brisa" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="largura">
  <h2>${L('conversar')}</h2>
  <div class="acoes"><a class="botao" href="${t(contato.whatsapp)}" ${fora}>${L('orcamento')}</a><a class="texto" href="${t(contato.vaga)}" ${fora}>${L('vaga')}${seta}</a><a class="texto" href="${contato.linkedin}" ${fora}>LinkedIn${seta}</a></div>
</div></section>`;
  }

  // curriculo em HTML; o PDF sai dele: Chrome --headless --no-pdf-header-footer --print-to-pdf
  const li = (s) => `<div class="i"><h3>${t(P[s].nome)} <small>${t(P[s].situacao)}</small></h3><p>${t(P[s].caso || P[s].resumo)}</p><p class="s">${t(P[s].ficha.at(-1)[1])}</p></div>`;
  gravar(`fonte/curriculo-${i ? 'en' : 'pt'}.html`, `<!DOCTYPE html><html lang="${i ? 'en' : 'pt-BR'}"><head><meta charset="utf-8"><title>Gustavo Aguiar</title><style>
@font-face{font-family:Archivo;src:url(../fontes/archivo.woff2);font-weight:400 800;font-stretch:62% 125%}
@page{size:A4;margin:14mm 16mm}*{margin:0;padding:0;box-sizing:border-box}body{font:400 9.6pt/1.42 Archivo;color:#15181e}a{color:inherit}
h1{font-size:27pt;font-stretch:120%;font-weight:800;letter-spacing:-.03em;line-height:1.1;color:#35766c}h2{font-size:12pt;font-stretch:112%;margin:13pt 0 5pt;color:#35766c}
h3{font-size:10.2pt}small{font-weight:400;font-size:9pt;color:#535a66}.i{margin-bottom:6pt;break-inside:avoid}.s{color:#535a66}</style></head><body>
<h1>Gustavo Aguiar</h1><p><b>${i ? 'Developer: web, mobile and games' : 'Desenvolvedor: web, celular e jogos'}</b></p>
<p>Salvador, Bahia · WhatsApp +55 21 97981-4149 · <a href="${contato.linkedin}">LinkedIn</a> · <a href="${contato.github}">github.com/GustaGaspar</a> · <a href="${SITE}${base}">gustagaspar.github.io</a></p>
<p style="margin-top:8pt">${L('devTexto')}</p>
<h2>${L('projetos')}</h2>${['digitalmat', 'boombots', 'e-guia', 'hexastra', 'assistente-whatsapp'].map(li).join('')}
<h2>${L('experiencia')}</h2>${experiencia.map((e) => `<div class="i"><h3>${t(e[1])} <small>${t(e[2])}, ${t(e[0])}</small></h3><p>${t(e[3])}</p></div>`).join('')}
<h2>${L('ferramentas')}</h2>${ferramentas.map((f) => `<p><b>${t(f[0])}:</b> ${f[1]}</p>`).join('')}
</body></html>`);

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

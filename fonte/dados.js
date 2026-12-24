// Conteudo do portfolio. Cada texto e um par [portugues, ingles].
// Depois de mudar algo aqui: node fonte/gerar.js

const zap = 'https://wa.me/5521979814149?text=';
exports.contato = {
  whatsapp: [
    zap + encodeURIComponent('Olá Gustavo! Vi seu portfólio e quero conversar sobre um projeto.'),
    zap + encodeURIComponent('Hi Gustavo! I saw your portfolio and would like to talk about a project.'),
  ],
  vaga: [
    zap + encodeURIComponent('Olá Gustavo! Vi seu portfólio e quero falar sobre uma vaga de desenvolvedor.'),
    zap + encodeURIComponent('Hi Gustavo! I saw your portfolio and want to talk about a developer position.'),
  ],
  linkedin: 'https://www.linkedin.com/in/gustavo-aguiar-274943373',
  github: 'https://github.com/GustaGaspar',
};

exports.projetos = [
  {
    slug: 'boombots', nome: 'BoomBots', cor: '#ffc531', capa: 'boombots-1', video: 'boombots.mp4', poster: 'boombots-poster.webp',
    caso: ["Party game 3D para até 8 jogadores online. Fiz o jogo, os trailers e a página da loja, e lancei na Steam.","A 3D party game for up to 8 players online. I made the game, the trailers and the store page, and released it on Steam."],
    situacao: ['À venda na Steam', 'On sale on Steam'],
    resumo: [
      'Party game de bombas em 3D com robôs de sucata. Lançado na Steam em dezembro de 2026.',
      'A 3D bomb party game starring scrap robots. Released on Steam in December 2026.',
    ],
    link: 'https://store.steampowered.com/app/5626810/', acao: ['Ver na Steam', 'View on Steam'],
    ficha: [
      [['Plataforma', 'Platform'], ['Windows e macOS, com crossplay entre PC e celular', 'Windows and macOS, with PC and mobile crossplay']],
      [['Jogadores', 'Players'], ['Até 4 no mesmo PC, até 8 online', 'Up to 4 on one PC, up to 8 online']],
      [['Conteúdo', 'Content'], ['16 arenas, 8 mundos no modo História, 33 conquistas', '16 arenas, 8 Story mode worlds, 33 achievements']],
      [['Tecnologia', 'Built with'], 'Unity 6, C#, URP, Netcode, Steamworks'],
    ],
    texto: [
      [['O jogo', 'The game'], [
        'Exploda caixas, pegue poderes e seja o último robô de pé. Cada arena tem um perigo próprio: lava no vulcão, facas na cozinha, gelo no frigorífico. No modo História, cada mundo termina em um chefe.',
        'Blow up crates, grab power-ups and be the last robot standing. Every arena has its own hazard: lava in the volcano, knives in the kitchen, ice in the cold store. In Story mode, each world ends with a boss.',
      ]],
      [['Partidas online sem divergência', 'Online matches that stay in sync'], [
        'Numa explosão em cadeia, um atraso pequeno já decide quem vive. Por isso só o anfitrião decide o resultado: os outros aparelhos enviam comandos e recebem os eventos, em um protocolo de mensagens próprio sobre o Netcode.',
        'In a chain explosion, a small delay is enough to decide who lives. So only the host decides the outcome: the other devices send commands and receive events, over a custom message protocol on top of Netcode.',
      ]],
      [['Da primeira linha à loja', 'From first line to storefront'], [
        'Além do jogo, fiz a página da loja, os trailers, as conquistas, o salvamento na nuvem e o processo de envio das versões. As fases do modo História passam por um validador automático antes de cada build.',
        'Besides the game itself, I made the store page, trailers, achievements, cloud saves and the release upload process. Story levels go through an automatic validator before each build.',
      ]],
    ],
    galeria: [
      ['boombots-1', ['Arena da cozinha', 'Kitchen arena']], ['boombots-2', ['Arena do vulcão', 'Volcano arena']],
      ['boombots-3', ['Arena do fliperama', 'Arcade arena']], ['boombots-4', ['Chefe Prensa-Mor', 'Press boss fight']],
      ['boombots-5', ['Arena de combate', 'Combat arena']], ['boombots-6', ['Mina de cristais', 'Crystal mine']],
    ],
  },
  {
    slug: 'digitalmat', nome: 'DigitalMat', cor: '#ff7a2f', capa: 'digitalmat-1', palco: 'digitalmat-palco',
    caso: ["Academias controlavam presença no caderno e cobravam aluno por aluno. Agora uma foto faz a chamada e o Pix dá baixa sozinho.","Gyms tracked attendance on paper and chased payments one by one. Now a photo takes attendance and Pix payments settle themselves."],
    situacao: ['No ar', 'Live'],
    resumo: [
      'Sistema para academias de lutas: presença por reconhecimento facial, mensalidade no Pix e avisos no WhatsApp.',
      'Management system for martial arts gyms: face check-in, Pix payments and WhatsApp reminders.',
    ],
    link: 'https://digitalmat.web.app', acao: ['Abrir o site', 'Open the site'],
    ficha: [
      [['Plataforma', 'Platform'], ['Web, instalável no celular', 'Web, installable on phones']],
      [['Para quem', 'Made for'], ['Donos, professores e alunos de academias', 'Gym owners, teachers and students']],
      [['Pagamentos', 'Payments'], ['Pix com baixa automática e cartão recorrente', 'Pix with automatic settlement and recurring card']],
      [['Tecnologia', 'Built with'], 'React, TypeScript, Supabase, Postgres, ONNX Runtime'],
    ],
    texto: [
      [['O problema', 'The problem'], [
        'Muita academia controla presença no caderno e cobra mensalidade aluno por aluno. O DigitalMat junta chamada, graduação, financeiro e avisos em um só lugar.',
        'Many gyms track attendance on paper and chase payments one student at a time. DigitalMat brings attendance, belt progress, billing and reminders into one place.',
      ]],
      [['Chamada com uma foto', 'Attendance from one photo'], [
        'O professor fotografa a turma e o sistema reconhece quem está no tatame. O modelo de reconhecimento roda no próprio navegador, o rosto só é usado com autorização e o professor pode corrigir a lista.',
        'The teacher takes a photo of the class and the system recognizes who is on the mat. The recognition model runs in the browser itself, faces are only used with consent, and the teacher can correct the list.',
      ]],
      [['Dados de cada academia separados', 'Each gym’s data kept apart'], [
        'As permissões ficam no banco de dados, não só na tela. Um teste automático cria duas academias e tenta ler, alterar e apagar o que não é de cada uma.',
        'Permissions live in the database, not just in the interface. An automated test creates two gyms and tries to read, change and delete what belongs to the other.',
      ]],
    ],
    galeria: [
      ['digitalmat-2', ['Relatório de alunos em risco de sair', 'Report of students at risk of leaving']],
      ['digitalmat-3', ['Mensalidades do mês', 'Monthly payments']], ['digitalmat-4', ['Radar de graduação', 'Belt progress radar']],
    ],
    nota: ['Telas com dados de demonstração.', 'Screens show demo data.'],
  },
  {
    slug: 'e-guia', nome: 'E-Guia', cor: '#2fb8a6', capa: 'eguia-1', palco: 'eguia-palco',
    caso: ["Guias de turismo perdiam a conta de quem já pagou. O aplicativo reúne agenda, pagamentos e nota fiscal.","Tour guides lost track of who had paid. The app brings schedule, payments and invoices together."],
    situacao: ['Em breve na Play Store', 'Coming soon to Google Play'],
    resumo: [
      'Aplicativo Android para guias de turismo: agenda, pagamentos, nota fiscal e carteirinha.',
      'Android app for tour guides: schedule, payments, invoices and ID card.',
    ],
    link: 'https://eguia.web.app', acao: ['Abrir o site', 'Open the site'],
    ficha: [
      [['Plataforma', 'Platform'], 'Android'],
      [['Para quem', 'Made for'], ['Guias de turismo autônomos e MEI', 'Self-employed tour guides in Brazil']],
      [['Situação', 'Status'], ['Site no ar, app em preparação para a loja', 'Site live, app being prepared for the store']],
      [['Tecnologia', 'Built with'], 'React Native, Expo, TypeScript, Firebase, ML Kit'],
    ],
    texto: [
      [['O problema', 'The problem'], [
        'O guia anota serviços no caderno, no WhatsApp e em planilhas, e depois precisa lembrar qual agência já pagou. No E-Guia, cada serviço tem horário, empresa, valor e situação de pagamento.',
        'Guides keep jobs in notebooks, chats and spreadsheets, then have to remember which agency has paid. In E-Guia every job has a time, a company, a price and a payment status.',
      ]],
      [['Entrada sem digitação', 'No retyping'], [
        'Dá para colar a agenda do jeito que ela está anotada. A IA separa os serviços e o guia confere antes de salvar. A leitura da carteirinha acontece no aparelho, sem enviar a foto.',
        'Guides can paste their schedule exactly as they wrote it. AI splits it into jobs and the guide checks them before saving. The ID card is read on the device, without uploading the photo.',
      ]],
      [['Nota fiscal com conferência', 'Invoices with a final check'], [
        'O aplicativo preenche o Emissor Nacional e para na revisão. Quem confere e emite é sempre o guia.',
        'The app fills in the government invoice form and stops at the review step. The guide always checks and issues it.',
      ]],
    ],
    celulares: [['eguia-c1', ['Calendário', 'Calendar']], ['eguia-c2', ['Pagamentos', 'Payments']], ['eguia-c3', ['Nota fiscal', 'Invoice']], ['eguia-c4', ['Carteirinha', 'ID card']]],
  },
  {
    slug: 'hexastra', nome: 'Hexastra', cor: '#7f86ff', capa: 'hexastra-1',
    caso: ['Jogo de estratégia hexagonal com partidas online, ranking e um adversário que pensa sem travar a tela.', 'A hexagonal strategy game with online matches, ranking and an opponent that thinks without freezing the screen.'],
    situacao: ['Grátis no navegador', 'Free in the browser'],
    resumo: [
      'Estratégia com peças hexagonais e sem tabuleiro. Cerque a Rainha rival pelos seis lados.',
      'Strategy with hexagonal pieces and no board. Surround the rival Queen on all six sides.',
    ],
    link: 'https://gustagaspar.github.io/hexastra/', acao: ['Jogar', 'Play'],
    ficha: [
      [['Plataforma', 'Platform'], ['Navegador e Android', 'Browser and Android']],
      [['Modos', 'Modes'], ['Contra o computador, duelo, duplas e todos contra todos', 'Versus computer, duel, pairs and free-for-all']],
      [['Online', 'Online'], ['Partida rápida, salas e ranking', 'Quick match, rooms and ranking']],
      [['Tecnologia', 'Built with'], 'JavaScript, three.js, Firebase, Capacitor'],
    ],
    texto: [
      [['O jogo', 'The game'], [
        'Cada bicho anda de um jeito, e as próprias peças formam o tabuleiro. São 14 tipos de peça, e dá para escolher quais entram na partida.',
        'Each creature moves in its own way, and the pieces themselves form the board. There are 14 piece types, and players choose which ones to use.',
      ]],
      [['Conexão que funciona em qualquer rede', 'Connections that work on any network'], [
        'A primeira versão ligava os jogadores diretamente e travava entre algumas redes de celular. Troquei por jogadas gravadas em tempo real no Firebase. Quem cai volta e o jogo refaz a partida até o ponto certo.',
        'The first version connected players directly and stalled between some mobile networks. I replaced it with moves recorded in real time on Firebase. Players who drop can return, and the game replays the match to the right point.',
      ]],
      [['Adversário que pensa sem travar a tela', 'An opponent that thinks without freezing the screen'], [
        'O computador calcula as jogadas em um processo separado e com limite de tempo. Enquanto o jogador pensa, ele já adianta a resposta.',
        'The computer works out its moves in a separate thread with a time limit. While the player is thinking, it is already preparing a reply.',
      ]],
    ],
    galeria: [],
  },
  {
    slug: 'quilate', nome: 'Quilate', cor: '#c58ae0', capa: 'quilate-1',
    situacao: ['Grátis no navegador', 'Free in the browser'],
    resumo: [
      'Jogo de gemas em uma mesa 3D: compre minas e ateliês e atraia patronos antes dos rivais.',
      'A gem trading game on a 3D table: buy mines and workshops and win patrons before your rivals.',
    ],
    link: 'https://gustagaspar.github.io/quilate/', acao: ['Jogar', 'Play'],
    ficha: [
      [['Plataforma', 'Platform'], ['Navegador, no computador e no celular', 'Browser, on desktop and mobile']],
      [['Jogadores', 'Players'], ['2 a 4, contra bots ou online', '2 to 4, versus bots or online']],
      [['Online', 'Online'], ['Salas, duelo com relógio e ranking por ligas', 'Rooms, timed duels and league ranking']],
      [['Tecnologia', 'Built with'], 'JavaScript, three.js, Firebase'],
    ],
    texto: [
      [['O jogo', 'The game'], [
        'Pegue fichas, reserve cartas e monte um negócio que se paga sozinho. Quem chega a 15 pontos encerra a rodada.',
        'Take chips, reserve cards and build a business that pays for itself. Reaching 15 points ends the round.',
      ]],
      [['Mesa 3D com arte feita em código', 'A 3D table with art drawn in code'], [
        'Cartas, gemas, brasões e fichas são desenhados por código e aplicados na cena 3D. Os sons também são gerados na hora, então o jogo carrega sem baixar um pacote de arte.',
        'Cards, gems, crests and chips are drawn in code and applied to the 3D scene. Sounds are generated on the fly too, so the game loads without an art package.',
      ]],
      [['Todos veem a mesma partida', 'Everyone sees the same match'], [
        'Só o início e as jogadas ficam gravados. Cada aparelho refaz a partida a partir deles, e um teste automático confirma que o resultado é sempre idêntico.',
        'Only the starting state and the moves are stored. Each device rebuilds the match from them, and an automated test confirms the result is always identical.',
      ]],
    ],
    galeria: [['quilate-2', ['Partida com quatro jogadores', 'Four-player match']]],
  },
  {
    slug: 'masmorrada', nome: 'Masmorrada', cor: '#e0a045', capa: 'masmorrada-1',
    situacao: ['Grátis no navegador', 'Free in the browser'],
    resumo: [
      'Jogo de cartas de masmorra com monstros ridículos, itens piores ainda e amigos nada confiáveis.',
      'A dungeon card game with ridiculous monsters, worse equipment and untrustworthy friends.',
    ],
    link: 'https://gustagaspar.github.io/masmorrada/', acao: ['Jogar', 'Play'],
    ficha: [
      [['Plataforma', 'Platform'], ['Navegador, no computador e no celular', 'Browser, on desktop and mobile']],
      [['Jogadores', 'Players'], ['2 a 6, contra bots ou online', '2 to 6, versus bots or online']],
      [['Baralho', 'Deck'], ['189 cartas, 170 diferentes, todas ilustradas', '189 cards, 170 unique, all illustrated']],
      [['Tecnologia', 'Built with'], 'JavaScript, Canvas, Firebase'],
    ],
    texto: [
      [['O jogo', 'The game'], [
        'Abra a porta, encare o que sair dela ou peça ajuda. Vence quem chegar primeiro ao nível 10, ou ao 8 na partida curta. O baralho, os textos e as regras das cartas foram escritos para o jogo.',
        'Open the door and face whatever comes out, or ask for help. The first to reach level 10 wins, or level 8 in a short match. The deck, the text and the card rules were written for this game.',
      ]],
      [['Bots que contam o que fazem', 'Bots that show their moves'], [
        'No começo os bots jogavam rápido demais para acompanhar. Agora as regras correm na frente e a tela mostra uma ação por vez, com narração, carta em destaque e velocidade ajustável.',
        'At first the bots played too fast to follow. Now the rules run ahead while the screen shows one action at a time, with narration, a highlighted card and adjustable speed.',
      ]],
      [['O herói veste o que você equipa', 'Heroes wear what you equip'], [
        'Cada item aparece no corpo do personagem e muda junto com a classe e a raça. Na luta, herói e monstro ficam frente a frente, e cada carta jogada mexe na força de um dos lados diante de todos.',
        'Every item shows up on the character’s body and changes along with class and race. In a fight, hero and monster stand face to face, and each card played shifts one side’s strength in front of everyone.',
      ]],
      [['Partida online que não trava por causa de um jogador', 'Online matches that don’t stall on one player'], [
        'As salas aceitam até 6 pessoas, com bots nas vagas livres. Se alguém fica parado, um bot joga no lugar até a pessoa voltar.',
        'Rooms take up to 6 people, with bots in the free seats. If someone goes idle, a bot plays for them until they come back.',
      ]],
      [['Regras testadas em centenas de partidas', 'Rules tested over hundreds of matches'], [
        'As regras rodam separadas da tela. Com isso, um teste joga 300 partidas entre bots em segundos e aponta situações que travariam o jogo.',
        'The rules run separately from the screen. That lets a test play 300 bot matches in seconds and flag situations that would get the game stuck.',
      ]],
    ],
    galeria: [
      ['masmorrada-2', ['Tela inicial', 'Title screen']], ['masmorrada-3', ['Um chefão entra em cena', 'A boss makes its entrance']],
      ['masmorrada-4', ['Maldição explicada na tela', 'A curse explained on screen']], ['masmorrada-5', ['Página com todas as cartas', 'Page with every card']],
    ],
    nota: ['Ilustrações geradas com IA para o jogo.', 'Illustrations generated with AI for the game.'],
  },
  {
    slug: 'mission-47', nome: 'Mission 47', cor: '#e5574b', capa: 'mission47-1', palco: 'mission47-palco',
    caso: ["Survival horror em primeira pessoa, com mapas que mudam a cada partida e modo cooperativo online.","First-person survival horror with maps that change every run and online co-op."],
    situacao: ['Em desenvolvimento', 'In development'],
    resumo: [
      'Survival horror em primeira pessoa. A cada partida, portas, chaves e itens mudam de lugar.',
      'First-person survival horror. Doors, keys and items change places in every run.',
    ],
    ficha: [
      [['Plataforma', 'Platform'], ['PC', 'PC']],
      [['Modos', 'Modes'], ['História e Cerco, com até 4 jogadores online', 'Story and Siege, with up to 4 players online']],
      [['Situação', 'Status'], ['Em desenvolvimento, sem data de lançamento', 'In development, no release date yet']],
      [['Tecnologia', 'Built with'], 'Unity 6, C#, HDRP, VFX Graph'],
    ],
    texto: [
      [['O jogo', 'The game'], [
        'Escolha uma classe, explore com pouca munição e decida quando fugir. Os zumbis enxergam e ouvem, então cada tiro tem um preço. No modo Cerco, a equipe resiste a ondas até o resgate.',
        'Pick a class, explore with little ammunition and decide when to run. Zombies can see and hear, so every shot has a price. In Siege mode, the team holds out against waves until rescue arrives.',
      ]],
      [['Mapas sorteados que sempre têm saída', 'Random maps that can always be finished'], [
        'Uma semente decide trancas, códigos, chaves e inimigos. Para garantir que toda combinação tem solução, um personagem de teste percorre o mapa sozinho e reprova a fase se algo ficar fora de alcance.',
        'A seed decides locks, codes, keys and enemies. To make sure every combination can be solved, a test character walks the map by itself and rejects the level if anything is out of reach.',
      ]],
      [['Desempenho medido', 'Measured performance'], [
        'Cada sistema passa por medição de tempo de quadro e memória. Zumbis distantes usam modelos mais leves, e a interface só redesenha quando um valor muda.',
        'Each system is measured for frame time and memory. Distant zombies use lighter models, and the interface only redraws when a value changes.',
      ]],
    ],
    galeria: [
      ['mission47-3', ['Chefe no heliponto, modo Cerco', 'Helipad boss, Siege mode']], ['mission47-2', ['Menu da delegacia', 'Police station menu']],
      ['mission47-4', ['Sala online', 'Online lobby']],
    ],
    nota: ['Imagens de uma versão em desenvolvimento.', 'Images from a work-in-progress build.'],
  },
  {
    slug: 'sk-mods', nome: 'SK Mods', cor: '#ff8a1f', capa: 'skmods-1', semPalco: true,
    caso: ["Donos de servidores precisavam de sistemas prontos. Vendi scripts em Lua e fiz encomendas para clientes do Brasil e de fora.","Server owners needed ready-made systems. I sold Lua scripts and took custom orders from customers in Brazil and abroad."],
    situacao: ['Desde 2021', 'Since 2021'],
    resumo: [
      'Minha loja de scripts em Lua para servidores de GTA San Andreas online (MTA), com clientes no Brasil e no exterior.',
      'My store of Lua scripts for GTA San Andreas online servers (MTA), with customers in Brazil and abroad.',
    ],
    link: 'https://www.youtube.com/@SKModsMTA', acao: ['Ver o canal', 'See the channel'],
    ficha: [
      [['Plataforma', 'Platform'], 'Multi Theft Auto: San Andreas'],
      [['Clientes', 'Customers'], ['Donos de servidores de roleplay', 'Roleplay server owners']],
      [['Alcance', 'Reach'], ['23 vídeos e cerca de 96 mil visualizações no YouTube', '23 videos and around 96,000 views on YouTube']],
      [['Tecnologia', 'Built with'], 'Lua'],
    ],
    texto: [
      [['O que era vendido', 'What was sold'], [
        'Sistemas prontos para servidores de roleplay: bombeiros, hospital, banco, linhas de ônibus, algemas, assaltos e painéis de login. A loja também aceitava encomendas.',
        'Ready-made systems for roleplay servers: firefighters, hospital, bank, bus lines, handcuffs, robberies and login panels. The store also took custom orders.',
      ]],
      [['Feitos para o servidor dos outros', 'Made for other people’s servers'], [
        'Programei os scripts da loja; no começo, o Santos, meu parceiro na época, ajudou em um ou dois. Quem compra um script usa em um servidor com outros sistemas rodando, então cada um precisava funcionar em ambientes que eu não controlava.',
        'I programmed the store’s scripts; early on, my partner at the time, Santos, helped with one or two. A script goes into a server already running other systems, so each one had to work in environments I did not control.',
      ]],
      [['Detalhes que mudam o jogo', 'Details that change the game'], [
        'No sistema de algemas, a pessoa presa ainda anda e entra no carro como passageira, mas não atira nem dirige. No assalto a lojas, o atendente tem voz e pode reagir.',
        'In the handcuff system, a detained player can still walk and ride as a passenger, but cannot shoot or drive. In the store robbery, the clerk has a voice and may fight back.',
      ]],
    ],
    galeria: [
      ['skmods-2', ['Sistema de bombeiros', 'Firefighter system']], ['skmods-3', ['Painel das linhas de ônibus', 'Bus line panel']],
      ['skmods-4', ['Sistema de algemas', 'Handcuff system']], ['skmods-5', ['Sistema bancário', 'Banking system']],
    ],
    nota: ['Imagens tiradas dos vídeos de demonstração do canal. GTA San Andreas pertence à Rockstar Games; os scripts são independentes.', 'Images taken from the channel’s demo videos. GTA San Andreas belongs to Rockstar Games; the scripts are independent work.'],
  },
  {
    slug: 'assistente-whatsapp', nome: ['Assistente de WhatsApp', 'WhatsApp assistant'], cor: '#35c26b', conversa: true,
    caso: ["Um robô que responde com IA, entende o contexto de cada contato e sabe a hora de só observar. Roda em servidor próprio, com cópia diária.","A bot that replies with AI, understands each contact’s context and knows when to just watch. It runs on its own server with daily backups."],
    situacao: ['Rodando 24 horas', 'Running 24/7'],
    resumo: [
      'Robô que responde conversas com IA, hospedado em um servidor na nuvem.',
      'A bot that answers chats with AI, hosted on a cloud server.',
    ],
    ficha: [
      [['Plataforma', 'Platform'], ['WhatsApp, em servidor Linux', 'WhatsApp, on a Linux server']],
      [['Situação', 'Status'], ['Em uso, código privado', 'In use, private code']],
      [['Tecnologia', 'Built with'], 'Node.js, Docker, Oracle Cloud'],
    ],
    texto: [
      [['O que faz', 'What it does'], [
        'Lê as mensagens, considera o contexto de cada contato e responde no tom configurado. Regras por horário definem quando ele responde sozinho e quando apenas observa.',
        'It reads messages, takes each contact’s context into account and replies in the configured tone. Time-based rules decide when it answers on its own and when it only watches.',
      ]],
      [['Leve o bastante para um servidor de 1 GB', 'Light enough for a 1 GB server'], [
        'A primeira versão dependia de um navegador aberto. Troquei por uma conexão direta, sem navegador, e o robô passou a caber na menor máquina da nuvem.',
        'The first version depended on an open browser. I replaced it with a direct connection, and the bot now fits on the smallest cloud machine.',
      ]],
      [['Cuidado com a operação', 'Looking after it'], [
        'Há cópia de segurança diária, alerta no celular se a conexão cair, conferência do código antes de cada atualização e volta para a versão anterior quando preciso.',
        'There are daily backups, a phone alert if the connection drops, a code check before each update and a way back to the previous version when needed.',
      ]],
    ],
    galeria: [],
  },
];

exports.servicos = [
  [['Aplicativos e sistemas', 'Apps and systems'], [
    'Para tirar sua empresa do caderno e da planilha: cadastro, agenda, cobrança por Pix, relatórios e acesso pelo celular.',
    'To move your business off paper and spreadsheets: records, scheduling, payments, reports and mobile access.'], ['digitalmat', 'e-guia']],
  [['Automação e atendimento com IA', 'Automation and AI support'], [
    'Robôs que respondem no WhatsApp, leem documentos e fazem o trabalho repetido, com regras claras de quando chamar uma pessoa.',
    'Bots that answer on WhatsApp, read documents and take over repetitive work, with clear rules for when to call a person.'], ['assistente-whatsapp', 'e-guia']],
  [['Jogos e mods', 'Games and mods'], [
    'Jogos para PC, celular e navegador, com partidas online. Também scripts em Lua para servidores.',
    'Games for PC, mobile and browser, with online play. Also Lua scripts for servers.'], ['boombots', 'hexastra', 'sk-mods']],
];

exports.etapas = [
  [['Conversa', 'Talk'], ['Você explica o problema pelo WhatsApp. Não precisa saber nada de tecnologia.', 'You explain the problem over WhatsApp. No technical knowledge needed.']],
  [['Proposta', 'Proposal'], ['Você recebe por escrito o que será feito, o prazo e o valor.', 'You get the scope, the deadline and the price in writing.']],
  [['Versões para testar', 'Versions to try'], ['Você usa o sistema enquanto ele é feito e pede ajustes no caminho.', 'You use the product while it is being built and ask for changes along the way.']],
  [['Publicação', 'Launch'], ['Coloco no ar, na loja ou no seu servidor, e mostro como usar.', 'I put it online, in the store or on your server, and show you how to use it.']],
];

exports.experiencia = [
  [['2026', '2026'], ['Produtos próprios publicados', 'Own products released'], ['Desenvolvedor independente', 'Independent developer'], [
    'BoomBots na Steam, DigitalMat no ar para academias e três jogos online no navegador.',
    'BoomBots on Steam, DigitalMat live for gyms and three online browser games.']],
  [['Jun a ago de 2026', 'Jun to Aug 2026'], ['Analista de Suporte Técnico', 'Technical Support Analyst'], ['TransParaná, contrato temporário', 'TransParaná, temporary contract'], [
    'Cerca de 100 chamados por mês, gestão de usuários no Active Directory e Entra ID, Microsoft 365 e base de conhecimento interna.',
    'Around 100 tickets a month, user management in Active Directory and Entra ID, Microsoft 365 and an internal knowledge base.']],
  [['Mar de 2022 a nov de 2025', 'Mar 2022 to Nov 2025'], ['Técnico de Suporte de Informática', 'IT Support Technician'], ['Líteris Treinamento Online', 'Líteris Treinamento Online'], [
    'Administração de servidores Windows, políticas de grupo, permissões, rede e atendimento remoto aos colaboradores.',
    'Windows server administration, group policies, permissions, networking and remote support for staff.']],
  [['Desde 2021', 'Since 2021'], ['Programador e dono da SK Mods', 'Programmer and owner of SK Mods'], ['Loja de scripts em Lua', 'Lua script store'], [
    'Sistemas para servidores de GTA San Andreas online, vendidos no Brasil e no exterior.',
    'Systems for GTA San Andreas online servers, sold in Brazil and abroad.']],
  [['Em curso', 'Ongoing'], ['Ciência da Computação', 'Computer Science degree'], ['Unijorge, Salvador', 'Unijorge, Salvador'], [
    'Graduação em andamento. Inglês avançado.', 'Undergraduate degree in progress. Advanced English.']],
];

exports.ferramentas = [
  [['Jogos', 'Games'], 'Unity, C#, Lua, URP, HDRP, Netcode, Steamworks, three.js'],
  [['Web', 'Web'], 'TypeScript, JavaScript, React, Vite, PWA'],
  [['Celular', 'Mobile'], 'React Native, Expo, Capacitor'],
  [['Dados e servidores', 'Data and servers'], 'Supabase, Postgres, Firebase, Node.js, Docker'],
  [['Infraestrutura', 'Infrastructure'], 'Windows Server, Active Directory, Entra ID, Microsoft 365'],
];

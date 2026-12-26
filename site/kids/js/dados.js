// =============================================================
// DADOS DA VERSÃO KIDS — é aqui que você edita os textos "de dados"
// do site das crianças: configuração (menu, rodapé, frases do quiz),
// as 3 regras de ouro, a lista de missões, níveis, conquistas e o IPCA.
// Os nomes (B2M_MISSOES, B2M_NIVEIS...) são os MESMOS do site dos
// adultos: o motor js/app.js é o mesmo, só os dados mudam.
// É JavaScript puro: cuidado com as vírgulas e as aspas.
// Depois de editar, salve e recarregue a página (F5).
// Guia completo: docs/COMO-USAR-KIDS.md (fora da pasta site).
// =============================================================

// ---------- 1. Configuração do site kids (lida pelo ../js/app.js) ----------
window.B2M_CONFIG = {
  site: 'kids',
  nomeDoSite: 'btc2myfamily kids',
  // progresso separado do site dos adultos (nunca se misturam)
  chaveProgresso: 'b2m-kids-progresso-v1',
  // selozinho ao lado do logo
  selo: 'kids',
  // o "manifesto" (ícone para instalar o site) é o mesmo dos adultos
  manifesto: '../manifest.webmanifest',
  // liga os botões "🔊 Ouvir" (leitura em voz alta com a voz do aparelho)
  ouvir: true,
  // menu do topo ("arquivo" é sempre a partir da pasta kids/)
  menu: [
    { id: 'inicio', texto: 'Início', arquivo: 'index.html' },
    { id: 'jornada', texto: 'Missões', arquivo: 'jornada.html' },
    { id: 'ferramentas', texto: 'Ferramentas', arquivo: 'ferramentas.html' },
    { id: 'glossario', texto: 'Glossário', arquivo: 'glossario.html' },
    { id: 'progresso', texto: 'Meu progresso', arquivo: 'progresso.html' },
    { id: 'pais', texto: 'Para os pais', arquivo: 'pais.html' },
    { id: 'adultos', texto: 'Site dos adultos', arquivo: '../index.html' }
  ],
  // faixa de Natal do topo (aparece enquanto MODO_NATAL = true, no js/app.js)
  faixa: {
    emoji: '🎄',
    texto: 'Feliz Natal!',
    link: 'missoes/seu-presente.html',
    textoLink: 'Comece pela missão do presente'
  },
  // rodapé ({nome} vira o nome de quem deu o presente)
  rodape: {
    alerta: 'Este site nunca vai pedir suas 12 palavras. Se alguém pedir, chame um adulto.',
    paragrafos: [
      'Um presente de Natal com manual, feito com carinho por {nome} para a família.',
      'Sem login, sem anúncios e sem coletar nada. O seu progresso fica só neste aparelho.'
    ],
    links: [
      { texto: 'Missões', arquivo: 'jornada.html' },
      { texto: 'Ferramentas', arquivo: 'ferramentas.html' },
      { texto: 'Glossário', arquivo: 'glossario.html' },
      { texto: 'Meu progresso', arquivo: 'progresso.html' },
      { texto: 'Para pais e responsáveis', arquivo: 'pais.html' },
      { texto: 'Site dos adultos', arquivo: '../index.html' }
    ],
    fino: 'Conteúdo educativo para crianças e adolescentes, feito para ler em família. Não é recomendação de investimento.'
  },
  // frases do motor (quiz, botão de concluir, painel...) do jeito kids
  textos: {
    migalhaJornada: 'Missões',
    concluidaTitulo: 'Missão cumprida!',
    concluidaTexto: 'Você terminou esta missão em {data} e ganhou {xp} XP.',
    quaseTitulo: 'Falta pouquinho!',
    quaseTexto: 'Para terminar esta missão e ganhar {xp} XP, passe no quiz aqui em cima (acerte pelo menos {pct}%).',
    concluirTitulo: 'Terminou a missão?',
    concluirTexto: 'Aperte o botão para guardar a missão e ganhar o seu XP.',
    concluirBotao: 'Missão cumprida! (+{xp} XP)',
    concluirToast: 'Missão cumprida! +{xp} XP',
    quizNaoEncontrado: 'Quiz não encontrado: confira o nome “{slug}” em kids/js/quizzes.js.',
    quizSobretitulo: 'Hora do quiz',
    quizInfo: '{total} perguntas. Acerte {pct}% ou mais para passar e ganhar +{xp} XP. Acertou todas? Ganha mais +{xpPerfeito} XP!',
    quizMelhor: 'Seu melhor resultado até agora: {melhor} de {total}',
    quizEscolha: 'Escolha uma resposta para continuar.',
    quizPerfeito: 'Acertou tudo! Você é demais!',
    quizPassou: 'Mandou bem!',
    quizQuase: 'Quase! Vamos tentar de novo?',
    quizJaGanhou: 'Você já tinha ganhado o XP deste quiz. Jogar de novo ajuda a lembrar!',
    quizNaoPassou: 'Para passar, acerte pelo menos {pct}%. Leia a missão de novo (ou aperte Ouvir) e tente outra vez: pode tentar quantas vezes quiser!',
    quizAgoraConclua: 'Agora termine a missão lá embaixo para ganhar +{xp} XP ↓',
    quizToast: 'Quiz feito: +{xp} XP!',
    painelNivelMaximo: 'Nível máximo! Você é um Soberano mirim! 🦅',
    painelConquistasTexto: 'Cada selo mostra como ganhar. Os cinza ainda estão esperando por você.',
    painelPerfilTitulo: 'Seu apelido e emoji',
    painelNomeRotulo: 'Como quer ser chamado(a)?',
    painelNomeDica: 'Use um apelido (não precisa do nome completo). Fica só neste aparelho.',
    painelOndeTitulo: 'Onde fica o seu progresso?',
    painelOndeTexto: 'Só aqui, **neste aparelho**. Não tem login nem senha, e ninguém (nem {nome}) consegue ver. Se trocar de aparelho ou limpar o navegador, o progresso começa do zero. O seu bitcoin não muda nada com isso: ele continua guardadinho no mesmo lugar.',
    painelApagarPergunta: 'Quer começar de novo?',
    painelApagarTexto: 'Isso apaga missões, quizzes, XP, conquistas, apelido e emoji deste aparelho.',
    painelApagarConfirmar: 'Apagar todo o seu progresso deste aparelho? Não dá para desfazer. (O seu bitcoin continua guardado, não muda nada.)',
    painelSalvoToast: 'Prontinho! Salvo.',
    painelApagadoToast: 'Progresso apagado. Bora recomeçar!',
    glossarioBusca: 'Procurar uma palavra',
    glossarioExemplo: 'Ex.: satoshi, bloco, carteira',
    glossarioVazio: 'As palavras do glossário ainda estão chegando. Volte daqui a pouco!'
  }
};

// ---------- 2. As 3 regras de ouro (texto igual em todo o site kids) ----------
window.B2M_REGRAS_DE_OURO = [
  "As 12 palavras são o segredo do seu cofre: nunca mostre, fotografe ou digite em lugar nenhum. O envelope fica guardado com seus pais.",
  "Se alguém pedir suas palavras — no jogo, na internet ou pessoalmente — é golpe. Conte para um adulto de confiança.",
  "O preço do bitcoin sobe e desce: ele é para guardar por muitos anos, até você crescer."
];

// ---------- 3. As 10 missões (mesmos slugs do site dos adultos) ----------
window.B2M_MISSOES = [
  {
    "slug": "seu-presente",
    "order": 0,
    "emoji": "🎁",
    "title": "Você ganhou bitcoin!",
    "subtitle": "O que tem no envelope e quem guarda",
    "summary": "Descubra o que veio no seu presente, por que o envelope fica com seus pais e as 3 regras de ouro.",
    "durationMin": 6,
    "xp": 50,
    "hasQuiz": true
  },
  {
    "slug": "dinheiro",
    "order": 1,
    "emoji": "🪙",
    "title": "O que é dinheiro?",
    "subtitle": "Trocas, conchas, moedas e o sorvete que encolhe",
    "summary": "Como as pessoas trocavam coisas antigamente, o que faz um dinheiro ser bom e por que o sorvete fica mais caro (inflação).",
    "durationMin": 7,
    "xp": 100,
    "hasQuiz": true
  },
  {
    "slug": "bitcoin",
    "order": 2,
    "emoji": "🟠",
    "title": "Bitcoin: o dinheiro da internet",
    "subtitle": "Ninguém manda sozinho, só 21 milhões e os satoshis",
    "summary": "Quem inventou o Bitcoin, por que ninguém manda nele sozinho e o que são os sats, os pedacinhos de bitcoin.",
    "durationMin": 7,
    "xp": 100,
    "hasQuiz": true
  },
  {
    "slug": "como-funciona",
    "order": 3,
    "emoji": "⛓️",
    "title": "O caderno gigante",
    "subtitle": "Blockchain, mineradores e blocos",
    "summary": "O caderno que milhares de computadores conferem juntos, os mineradores e os blocos que chegam mais ou menos a cada 10 minutos.",
    "durationMin": 8,
    "xp": 150,
    "hasQuiz": true
  },
  {
    "slug": "chaves-e-carteiras",
    "order": 4,
    "emoji": "🔑",
    "title": "O cofre das 12 palavras",
    "subtitle": "Chaves, carteira e por que é segredo",
    "summary": "O que são as 12 palavras, o que é uma carteira e por que quem vê as palavras pode levar as moedas.",
    "durationMin": 7,
    "xp": 150,
    "hasQuiz": true
  },
  {
    "slug": "enviar-e-receber",
    "order": 5,
    "emoji": "📬",
    "title": "Mandar e receber",
    "subtitle": "Endereço é como uma caixinha de correio",
    "summary": "Como o bitcoin vai de um lugar para outro, por que sempre conferir o endereço e o que é a taxa (o selo da carta).",
    "durationMin": 7,
    "xp": 150,
    "hasQuiz": true
  },
  {
    "slug": "comprar-e-vender",
    "order": 6,
    "emoji": "🐷",
    "title": "Como se consegue bitcoin?",
    "subtitle": "Ganhar, poupar, trabalhar e comprar só com um adulto",
    "summary": "Os jeitos de conseguir bitcoin: ganhar de presente, poupar, trabalhar e, sempre com um adulto, comprar.",
    "durationMin": 6,
    "xp": 100,
    "hasQuiz": true
  },
  {
    "slug": "golpes",
    "order": 7,
    "emoji": "🕵️",
    "title": "Detetive anti-golpe",
    "subtitle": "Ninguém de verdade pede seu segredo",
    "summary": "Os truques que os golpistas usam, os sinais de alerta e o que fazer: chamar um adulto de confiança.",
    "durationMin": 7,
    "xp": 150,
    "hasQuiz": true
  },
  {
    "slug": "independencia",
    "order": 8,
    "emoji": "🦅",
    "title": "Quando eu crescer",
    "subtitle": "Autocustódia e soberania: um dia o cofre vai ser só seu",
    "summary": "O que é cuidar do próprio dinheiro, o que muda quando você crescer e por que esse passo vai ser feito junto com um adulto.",
    "durationMin": 8,
    "xp": 200,
    "hasQuiz": true
  },
  {
    "slug": "continue-estudando",
    "order": 9,
    "emoji": "🚀",
    "title": "Continue explorando",
    "subtitle": "Livros, ferramentas e conversas em família",
    "summary": "Ideias para continuar aprendendo: livros, joguinhos do site e boas perguntas para conversar em família.",
    "durationMin": 5,
    "xp": 50,
    "hasQuiz": false
  }
];

// ---------- 4. Níveis (mesmos pontos de XP do site dos adultos) ----------
window.B2M_NIVEIS = [
  { "id": "novato", "name": "Ovinho", "emoji": "🥚", "minXp": 0 },
  { "id": "curioso", "name": "Pintinho curioso", "emoji": "🐣", "minXp": 150 },
  { "id": "aprendiz", "name": "Explorador", "emoji": "🔎", "minXp": 400 },
  { "id": "hodler", "name": "Desvendador de blocos", "emoji": "🧩", "minXp": 800 },
  { "id": "cypherpunk", "name": "Guardião do cofre", "emoji": "🛡️", "minXp": 1300 },
  { "id": "soberano", "name": "Soberano mirim", "emoji": "🦅", "minXp": 1800 }
];

// ---------- 5. Conquistas (mesmos "id" do site dos adultos: as regras ficam no js/app.js) ----------
window.B2M_CONQUISTAS = [
  { "id": "presente-aberto", "emoji": "🎁", "name": "Presente aberto", "description": "Entrou no site kids pela primeira vez." },
  { "id": "guardiao", "emoji": "🔐", "name": "Guardião do segredo", "description": "Terminou a missão “Você ganhou bitcoin!”." },
  { "id": "cacador-de-inflacao", "emoji": "🍦", "name": "Caçador do sorvete que encolhe", "description": "Terminou a missão “O que é dinheiro?”." },
  { "id": "minerador", "emoji": "⛏️", "name": "Minerador mirim", "description": "Terminou a missão “O caderno gigante”." },
  { "id": "detector-de-golpes", "emoji": "🕵️", "name": "Detetive anti-golpe", "description": "Acertou todas as perguntas do quiz dos golpes." },
  { "id": "cdf", "emoji": "🧠", "name": "Craque dos quizzes", "description": "Passou em todos os quizzes." },
  { "id": "soberano", "emoji": "🦅", "name": "Soberano mirim", "description": "Terminou todas as missões." },
  { "id": "noite-de-natal", "emoji": "🎄", "name": "Noite de Natal", "description": "Aprendeu no dia 24 ou 25 de dezembro." }
];

// ---------- 6. XP do quiz (igual ao dos adultos) ----------
window.B2M_XP_QUIZ = {
  "passou": 50,
  "perfeito": 25
};

// ---------- 7. Inflação no Brasil (IPCA), para a calculadora "o sorvete que encolhe" ----------
// Cópia do js/dados.js dos adultos. Se atualizar lá, atualize aqui também.
window.B2M_IPCA = {
  "anos": [
    {
      "year": 1995,
      "pct": 22.41
    },
    {
      "year": 1996,
      "pct": 9.56
    },
    {
      "year": 1997,
      "pct": 5.22
    },
    {
      "year": 1998,
      "pct": 1.65
    },
    {
      "year": 1999,
      "pct": 8.94
    },
    {
      "year": 2000,
      "pct": 5.97
    },
    {
      "year": 2001,
      "pct": 7.67
    },
    {
      "year": 2002,
      "pct": 12.53
    },
    {
      "year": 2003,
      "pct": 9.3
    },
    {
      "year": 2004,
      "pct": 7.6
    },
    {
      "year": 2005,
      "pct": 5.69
    },
    {
      "year": 2006,
      "pct": 3.14
    },
    {
      "year": 2007,
      "pct": 4.46
    },
    {
      "year": 2008,
      "pct": 5.9
    },
    {
      "year": 2009,
      "pct": 4.31
    },
    {
      "year": 2010,
      "pct": 5.91
    },
    {
      "year": 2011,
      "pct": 6.5
    },
    {
      "year": 2012,
      "pct": 5.84
    },
    {
      "year": 2013,
      "pct": 5.91
    },
    {
      "year": 2014,
      "pct": 6.41
    },
    {
      "year": 2015,
      "pct": 10.67
    },
    {
      "year": 2016,
      "pct": 6.29
    },
    {
      "year": 2017,
      "pct": 2.95
    },
    {
      "year": 2018,
      "pct": 3.75
    },
    {
      "year": 2019,
      "pct": 4.31
    },
    {
      "year": 2020,
      "pct": 4.52
    },
    {
      "year": 2021,
      "pct": 10.06
    },
    {
      "year": 2022,
      "pct": 5.79
    },
    {
      "year": 2023,
      "pct": 4.62
    },
    {
      "year": 2024,
      "pct": 4.83
    },
    {
      "year": 2025,
      "pct": 4.26
    }
  ],
  "fonte": {
    "name": "IBGE — Índice Nacional de Preços ao Consumidor Amplo (IPCA)",
    "url": "https://www.ibge.gov.br/estatisticas/economicas/precos-e-custos/9256-indice-nacional-de-precos-ao-consumidor-amplo.html"
  },
  "atualizado": {
    "dataUntil": "dezembro de 2025",
    "publishedAt": "2026-01-09"
  },
  "calculadoraBcb": "https://www3.bcb.gov.br/CALCIDADAO/"
};

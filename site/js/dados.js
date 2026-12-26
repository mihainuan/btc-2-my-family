// =============================================================
// DADOS DO SITE — é aqui que você edita textos "de dados":
// missões (lista), níveis, conquistas, quizzes, glossário, golpes,
// recursos e a tabela do IPCA. É JavaScript puro: cuidado com as
// vírgulas e as aspas. Depois de editar, recarregue a página.
// =============================================================
window.B2M_REGRAS_DE_OURO = [
  "Nunca mostre, fotografe ou digite suas 12 palavras em lugar nenhum.",
  "Ninguém de “suporte” vai te procurar: quem procura é golpista.",
  "Bitcoin oscila muito: pense em anos, não em dias."
];

window.B2M_MISSOES = [
  {
    "slug": "seu-presente",
    "order": 0,
    "emoji": "🎁",
    "title": "Você ganhou bitcoin! E agora?",
    "subtitle": "Os primeiros 10 minutos com o seu presente",
    "summary": "O que tem no envelope, as 3 regras de ouro e onde guardar as suas 12 palavras.",
    "durationMin": 10,
    "xp": 50,
    "hasQuiz": true
  },
  {
    "slug": "dinheiro",
    "order": 1,
    "emoji": "🫠",
    "title": "Por que o dinheiro derrete",
    "subtitle": "Inflação, real, cruzeiro e o truque mais antigo do mundo",
    "summary": "O que é dinheiro, quem cria e por que ele perde valor com o tempo, com a história do Brasil como prova.",
    "durationMin": 12,
    "xp": 100,
    "hasQuiz": true
  },
  {
    "slug": "bitcoin",
    "order": 2,
    "emoji": "🟠",
    "title": "Bitcoin: o dinheiro que ninguém controla",
    "subtitle": "21 milhões, satoshis e um tal de Satoshi Nakamoto",
    "summary": "O que é Bitcoin, de onde veio, por que tem limite de 21 milhões e o que são sats.",
    "durationMin": 12,
    "xp": 100,
    "hasQuiz": true
  },
  {
    "slug": "como-funciona",
    "order": 3,
    "emoji": "⛓️",
    "title": "Como funciona por dentro",
    "subtitle": "Blockchain, mineração e por que ninguém consegue trapacear",
    "summary": "Blocos, hashes, mineradores, nós e o halving, explicados sem matemática chata (e com um mini-minerador pra você brincar).",
    "durationMin": 15,
    "xp": 150,
    "hasQuiz": true
  },
  {
    "slug": "chaves-e-carteiras",
    "order": 4,
    "emoji": "🔑",
    "title": "Chaves, 12 palavras e carteiras",
    "subtitle": "Quem tem a chave, tem o dinheiro",
    "summary": "Chave privada, seed, endereço e carteira: o que é cada coisa, e como as SUAS 12 palavras foram criadas jogando um dado.",
    "durationMin": 15,
    "xp": 150,
    "hasQuiz": true
  },
  {
    "slug": "enviar-e-receber",
    "order": 5,
    "emoji": "📲",
    "title": "Enviar e receber sem medo",
    "subtitle": "Endereços, QR codes, taxas e confirmações",
    "summary": "Como receber e mandar bitcoin com segurança, quanto custa, quanto tempo demora e o que é a Lightning.",
    "durationMin": 15,
    "xp": 150,
    "hasQuiz": true
  },
  {
    "slug": "comprar-e-vender",
    "order": 6,
    "emoji": "🇧🇷",
    "title": "Comprar e vender no Brasil",
    "subtitle": "Corretoras, P2P, compras recorrentes e o Leão",
    "summary": "Onde e como comprar e vender, por que sacar para a sua própria carteira e o básico sobre impostos.",
    "durationMin": 12,
    "xp": 100,
    "hasQuiz": true
  },
  {
    "slug": "golpes",
    "order": 7,
    "emoji": "🛡️",
    "title": "Golpes: como não cair em nenhum",
    "subtitle": "Prometeu lucro fácil? É golpe.",
    "summary": "Os golpes mais comuns com bitcoin no Brasil, os sinais de alerta e um jogo para treinar o seu faro.",
    "durationMin": 12,
    "xp": 150,
    "hasQuiz": true
  },
  {
    "slug": "independencia",
    "order": 8,
    "emoji": "🗽",
    "title": "Sua independência começa aqui",
    "subtitle": "Mova seus sats para uma carteira que só você conhece",
    "summary": "O passo mais importante: criar a sua própria carteira, fazer backup e assumir o controle de verdade.",
    "durationMin": 20,
    "xp": 200,
    "hasQuiz": true
  },
  {
    "slug": "continue-estudando",
    "order": 9,
    "emoji": "📚",
    "title": "Continue estudando",
    "subtitle": "O caminho de quem quer ir além",
    "summary": "Livros, sites, vídeos e ferramentas para continuar aprendendo no seu ritmo.",
    "durationMin": 8,
    "xp": 50,
    "hasQuiz": false
  }
];

window.B2M_NIVEIS = [
  {
    "id": "novato",
    "name": "Novato",
    "emoji": "🐣",
    "minXp": 0
  },
  {
    "id": "curioso",
    "name": "Curioso",
    "emoji": "🔎",
    "minXp": 150
  },
  {
    "id": "aprendiz",
    "name": "Aprendiz",
    "emoji": "📘",
    "minXp": 400
  },
  {
    "id": "hodler",
    "name": "Hodler",
    "emoji": "💎",
    "minXp": 800
  },
  {
    "id": "cypherpunk",
    "name": "Cypherpunk",
    "emoji": "🕶️",
    "minXp": 1300
  },
  {
    "id": "soberano",
    "name": "Soberano",
    "emoji": "👑",
    "minXp": 1800
  }
];

window.B2M_CONQUISTAS = [
  {
    "id": "presente-aberto",
    "emoji": "🎁",
    "name": "Presente aberto",
    "description": "Entrou na área da família pela primeira vez."
  },
  {
    "id": "guardiao",
    "emoji": "🔐",
    "name": "Guardião das 12 palavras",
    "description": "Concluiu a missão \"Você ganhou bitcoin! E agora?\"."
  },
  {
    "id": "cacador-de-inflacao",
    "emoji": "🫠",
    "name": "Caçador de inflação",
    "description": "Entendeu por que o dinheiro derrete."
  },
  {
    "id": "minerador",
    "emoji": "⛏️",
    "name": "Minerador de primeira viagem",
    "description": "Concluiu a missão sobre como o Bitcoin funciona por dentro."
  },
  {
    "id": "detector-de-golpes",
    "emoji": "🛡️",
    "name": "Detector de golpes",
    "description": "Gabaritou o quiz de golpes."
  },
  {
    "id": "cdf",
    "emoji": "🧠",
    "name": "CDF do Bitcoin",
    "description": "Passou em todos os quizzes."
  },
  {
    "id": "soberano",
    "emoji": "🗽",
    "name": "Soberano",
    "description": "Concluiu todas as missões da jornada."
  },
  {
    "id": "noite-de-natal",
    "emoji": "🎄",
    "name": "Noite de Natal",
    "description": "Estudou no dia 24 ou 25 de dezembro."
  }
];

window.B2M_XP_QUIZ = {
  "passou": 50,
  "perfeito": 25
};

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

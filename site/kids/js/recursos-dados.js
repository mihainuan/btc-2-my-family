// =============================================================
// RECURSOS KIDS — livros, sites e ferramentas para a criança e a família.
// Mesmo formato do js/recursos-dados.js dos adultos:
//   title, kind (site | ferramenta | livro | documentario), language (pt | en),
//   level (iniciante | intermediario | avancado), description, url, free (true/false).
// Na versão kids, o nível quer dizer:
//   iniciante = para ler/usar junto com um adulto (6 a 11 anos)
//   intermediario = para quem já tem 12 anos ou mais
//   avancado = para adolescentes (13+) que querem ir mais fundo
// Cada descrição termina com uma frase “Pais:” (dica rápida para os adultos).
// Só entram itens conferidos (título, autor e endereço). Na dúvida, não coloque.
//
// ATENÇÃO aos links internos (ferramentas kids e site dos adultos): o endereço é
// relativo à pasta kids/missoes/, porque a lista <div data-recursos> fica na missão
// kids/missoes/continue-estudando.html. Se usar a lista numa página da pasta kids/,
// troque "../ferramentas.html" por "ferramentas.html" e "../../index.html" por "../index.html".
// =============================================================
window.B2M_RECURSOS = [
  {
    "title": "Ferramentas kids do btc2myfamily",
    "kind": "ferramenta",
    "language": "pt",
    "level": "iniciante",
    "description": "Minerador de brincadeira, laboratório de hash, jogo “Golpe ou não?”, calculadora de satoshis e mais, tudo explicado para crianças. Funciona no navegador e nunca pede as suas palavras. Pais: ótimo para jogar junto em 10 minutos.",
    "url": "../ferramentas.html",
    "free": true
  },
  {
    "title": "Dinheiro custa dinheiro (Banco Central do Brasil)",
    "kind": "livro",
    "language": "pt",
    "level": "iniciante",
    "description": "História em quadrinhos gratuita do Banco Central, com personagens crianças conversando sobre dinheiro. Combina com a missão “O que é dinheiro?”. Pais: é um PDF; leiam juntos na tela ou imprimam.",
    "url": "https://www.bcb.gov.br/content/acessoinformacao/museudocs/pub/dinheiro_custa_dinheiro.pdf",
    "free": true
  },
  {
    "title": "Bitcoin Money: A Tale of Bitville Discovering Good Money (Michael Caras)",
    "kind": "livro",
    "language": "en",
    "level": "iniciante",
    "description": "Livro ilustrado sobre a cidade de Bitville, onde as crianças abrem negócios, fazem trocas e descobrem o que é um bom dinheiro. Pais: está em inglês (há edições em espanhol e francês); dá para ler junto, traduzindo na hora.",
    "url": "https://allstora.com/products/bitcoin-money-a-tale-of-bitville-discovering-good-money",
    "free": false
  },
  {
    "title": "mempool.space",
    "kind": "ferramenta",
    "language": "en",
    "level": "iniciante",
    "description": "O “rastreador dos Correios” do Bitcoin: mostra os blocos chegando e a fila de transações. Com o endereço do cofre, dá para ver o saldo sem abrir o envelope. Pais: usem com a criança e colem só o endereço, nunca as palavras.",
    "url": "https://mempool.space",
    "free": true
  },
  {
    "title": "Dinheiro no Brasil (Banco Central do Brasil)",
    "kind": "livro",
    "language": "pt",
    "level": "intermediario",
    "description": "Cartilha gratuita do Banco Central sobre a história do dinheiro no Brasil, das primeiras moedas ao real. Boa para quem tem 12 anos ou mais. Pais: é um PDF; vale ler junto um capítulo por vez.",
    "url": "https://www.bcb.gov.br/content/acessoinformacao/museudocs/pub/Cartilha_Dinheiro_no_Brasil.pdf",
    "free": true
  },
  {
    "title": "Site do btc2myfamily para adultos (13+)",
    "kind": "site",
    "language": "pt",
    "level": "avancado",
    "description": "As mesmas 10 missões, com mais detalhes, para quando você se sentir pronto. O seu progresso do site kids continua guardado. Pais: adolescentes de 13 ou 14 anos costumam dar conta, de preferência com vocês por perto.",
    "url": "../../index.html",
    "free": true
  },
  {
    "title": "Bitcoin Diploma (Mi Primer Bitcoin)",
    "kind": "site",
    "language": "en",
    "level": "avancado",
    "description": "Curso gratuito e de código aberto, criado em El Salvador, com a história do dinheiro e o básico do Bitcoin, traduzido por voluntários para vários idiomas. Pais: indicado para adolescentes; confiram juntos se já existe a versão em português.",
    "url": "https://github.com/MyFirstBitcoin",
    "free": true
  }
];

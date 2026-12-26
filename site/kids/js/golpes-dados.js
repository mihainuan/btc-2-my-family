// =============================================================
// JOGO “GOLPE OU NÃO?” KIDS — situações do dia a dia de uma criança.
// Mesmo formato do js/golpes-dados.js dos adultos:
//   id (sem espaço), channel (onde aconteceu), from (quem mandou), message (a situação),
//   isScam (true = golpe, false = legítimo), explanation (a explicação depois da resposta),
//   signals (os sinais que entregam o golpe, ou por que parece legítimo).
// Valores de channel que a ferramenta conhece:
//   whatsapp, instagram, email, sms, telefone, site, pessoalmente, app
// Regra: toda explicação de golpe termina com “chame um adulto de confiança”.
// É JavaScript puro: cuidado com as vírgulas e as aspas. Depois de editar, recarregue a página.
// =============================================================
window.B2M_GOLPES = [
  {
    "id": "jogo-skins",
    "channel": "app",
    "from": "Chat do jogo · MestreDasSkins_99",
    "message": "E aí, parceiro! 😎 Tô dando 5.000 moedas do jogo e a skin LENDÁRIA de graça. É só me mandar as 12 palavras da sua carteira de bitcoin. Corre que só vale pros 3 primeiros! ⏰",
    "isScam": true,
    "explanation": "Ninguém precisa das suas palavras para te dar presente. Quem vê as palavras leva as moedas do seu cofre, e não tem como pegar de volta. Não responda, saia da conversa e chame um adulto de confiança.",
    "signals": [
      "Pede as 12 palavras",
      "Presente grátis bom demais",
      "Pressa: “só pros 3 primeiros”",
      "Desconhecido no chat do jogo"
    ]
  },
  {
    "id": "youtuber-dobro",
    "channel": "site",
    "from": "Live “MEGA SORTEIO BITCOIN” 🔴",
    "message": "Numa live, um youtuber famoso aparece dizendo: “Para comemorar 10 milhões de inscritos, quem mandar 1 bitcoin para o QR code da tela recebe 2 de volta! Mande 1 e ganhe 2, só durante a live!”",
    "isScam": true,
    "explanation": "“Mande 1 e ganhe 2” é sempre golpe. Muitas vezes é um vídeo antigo ou falso, feito com montagem. Tudo o que alguém manda vai direto para o golpista e não volta. Feche a live e chame um adulto de confiança.",
    "signals": [
      "“Mande 1 e ganhe 2”",
      "Famoso pedindo dinheiro para você",
      "Pressa: “só durante a live”"
    ]
  },
  {
    "id": "colega-foto",
    "channel": "pessoalmente",
    "from": "Um colega da escola",
    "message": "No recreio, um colega fala: “Você ganhou bitcoin? Que legal! Me conta quais são as suas 12 palavras? Ou traz o envelope amanhã pra gente tirar uma foto, é só pra eu ver como é!”",
    "isScam": true,
    "explanation": "Talvez o colega esteja só curioso, mas a regra vale para todo mundo: ninguém pode ver as palavras, nem amigo. Uma foto pode ir parar em qualquer lugar, e quem vê as palavras pode levar as moedas. O envelope fica lacrado com seus pais. Diga “não posso” e chame um adulto de confiança.",
    "signals": [
      "Pede as palavras",
      "Quer tirar foto do envelope",
      "“É só pra ver” não muda a regra"
    ]
  },
  {
    "id": "app-verificar",
    "channel": "app",
    "from": "CarteiraSegura PRO 🔐",
    "message": "⚠️ ATENÇÃO: sua carteira de bitcoin precisa ser VERIFICADA hoje. Digite as suas 12 palavras abaixo para não perder seus bitcoins. [Digite a palavra 1...]",
    "isScam": true,
    "explanation": "Carteira de verdade nunca pede para “verificar” digitando as 12 palavras. Um campo pedindo as palavras é a armadilha. Feche o aplicativo sem digitar nada e chame um adulto de confiança.",
    "signals": [
      "Pede para digitar as 12 palavras",
      "Susto: “para não perder”",
      "Prazo: “hoje”"
    ]
  },
  {
    "id": "suporte-falso",
    "channel": "whatsapp",
    "from": "Suporte Bitcoin Oficial ✅",
    "message": "Olá! Aqui é o suporte oficial do Bitcoin. Sua conta vai ser BLOQUEADA em 30 minutos. Para desbloquear, responda com as 12 palavras do seu envelope. 🔒",
    "isScam": true,
    "explanation": "O Bitcoin não tem dono, não tem “suporte oficial” e não bloqueia ninguém. O selinho ✅ no nome não prova nada. Não responda e chame um adulto de confiança.",
    "signals": [
      "Pede as 12 palavras",
      "Ameaça de bloqueio",
      "Bitcoin não tem “suporte oficial”",
      "Ele te procurou, você não pediu ajuda"
    ]
  },
  {
    "id": "amigo-online",
    "channel": "instagram",
    "from": "luna.amiga.gamer",
    "message": "Oi!! Você é muito legal, já somos melhores amigos 💖 Me conta onde seus pais guardam o envelope do bitcoin? E não fala pra eles que a gente conversa, tá? É nosso segredinho 🤫",
    "isScam": true,
    "explanation": "Desconhecido que fica amigo rápido demais e pede segredo dos seus pais é sinal de perigo. Adulto do bem não pede para esconder conversa da sua família. Pare de responder, não conte nada sobre o envelope e chame um adulto de confiança.",
    "signals": [
      "Amizade rápida demais com alguém que você não conhece",
      "Pede segredo dos seus pais",
      "Quer saber onde fica o envelope"
    ]
  },
  {
    "id": "premio-quiz",
    "channel": "email",
    "from": "premios-bitcoin-kids.example",
    "message": "🎉 PARABÉNS! Você foi sorteado no quiz do Bitcoin e ganhou 1 BITCOIN! Para receber, clique no link e preencha as suas 12 palavras. Prêmio válido só até meia-noite!",
    "isScam": true,
    "explanation": "Você não se inscreveu em sorteio nenhum, e ninguém sorteia bitcoin de graça. Quando o prêmio pede as suas palavras, o golpista quer levar o seu cofre. Não clique no link e chame um adulto de confiança.",
    "signals": [
      "Prêmio que você não pediu",
      "Link estranho",
      "Pede as 12 palavras",
      "Prazo: “só até meia-noite”"
    ]
  },
  {
    "id": "ligacao-nome-dos-pais",
    "channel": "telefone",
    "from": "Número desconhecido",
    "message": "“Oi, eu trabalho com o seu pai. Ele está numa reunião e pediu para você abrir o envelope do bitcoin e ler as palavras para mim, rapidinho, que é urgente.”",
    "isScam": true,
    "explanation": "Seus pais nunca vão pedir para você abrir o envelope ou ler as palavras para outra pessoa. Golpistas usam o nome da família e a pressa para confundir. Desligue e chame um adulto de confiança.",
    "signals": [
      "Usa o nome dos seus pais",
      "Pede para abrir o envelope e ler as palavras",
      "Urgência: “rapidinho”"
    ]
  },
  {
    "id": "pais-mempool",
    "channel": "pessoalmente",
    "from": "Sua mãe",
    "message": "Sua mãe abre o site mempool.space no computador, cola o ENDEREÇO do seu cofre e mostra: “Olha, seu presente está aqui, guardadinho!” O envelope continua fechado na gaveta dela.",
    "isScam": false,
    "explanation": "Isso é legítimo. O endereço é como o número da caixinha de correio: dá para mostrar e serve só para ver o saldo ou receber. Ninguém abriu o envelope nem pediu as palavras.",
    "signals": [
      "Usa só o endereço, nunca as palavras",
      "O envelope continua lacrado",
      "É um adulto de confiança, junto com você"
    ]
  },
  {
    "id": "professora",
    "channel": "pessoalmente",
    "from": "A professora de Matemática",
    "message": "Na aula, a professora desenha blocos na lousa e explica como funciona o caderno gigante do Bitcoin. No fim, ela diz: “E lembrem: nunca mostrem as palavras de uma carteira para ninguém, nem para mim!”",
    "isScam": false,
    "explanation": "Legítimo! Ela ensinou como o Bitcoin funciona e não pediu nada. Quem ensina de verdade repete a regra de ouro: as palavras não se mostram para ninguém.",
    "signals": [
      "Não pede palavras nem dinheiro",
      "Explica para a turma toda",
      "Repete a regra de ouro"
    ]
  },
  {
    "id": "vovo-missao",
    "channel": "whatsapp",
    "from": "Vovó 💛",
    "message": "Oi, meu amor! Como vai a missão do bitcoin? Já chegou na do Detetive anti-golpe? Me conta no domingo, no almoço! Beijos 😘",
    "isScam": false,
    "explanation": "Legítimo! É alguém da família, que você conhece, querendo conversar. Ela não pediu palavras, dinheiro nem segredo. Conversar sobre o que você aprendeu é ótimo.",
    "signals": [
      "Pessoa conhecida da família",
      "Não pede palavras nem dinheiro",
      "Só quer saber como você está"
    ]
  },
  {
    "id": "tio-presente",
    "channel": "email",
    "from": "Tio (quem te deu o presente)",
    "message": "Feliz Natal! 🎄 O seu bitcoin está no envelope lacrado, guardado com seus pais. Quando quiser, a gente vê o saldo junto pelo endereço. Você nunca vai precisar me contar as palavras!",
    "isScam": false,
    "explanation": "Legítimo! Ele lembra que o envelope fica com seus pais e que o saldo se vê pelo endereço. E deixa claro que não precisa das palavras. É assim que fala quem quer te proteger.",
    "signals": [
      "Ninguém pede as palavras",
      "Lembra que o envelope fica com seus pais",
      "Combina de fazer as coisas junto"
    ]
  }
];

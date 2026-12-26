// =============================================================
// DADOS DO SITE — é aqui que você edita textos "de dados":
// missões (lista), níveis, conquistas, quizzes, glossário, golpes,
// recursos e a tabela do IPCA. É JavaScript puro: cuidado com as
// vírgulas e as aspas. Depois de editar, recarregue a página.
// =============================================================
window.B2M_GOLPES = [
  {
    "id": "suporte-falso",
    "channel": "whatsapp",
    "from": "Suporte Carteira Oficial ✅",
    "message": "Olá! 👋 Identificamos uma atividade suspeita na sua carteira de bitcoin. Para evitar o BLOQUEIO dos seus fundos, precisamos validar a sua frase de recuperação (12 palavras) em até 30 minutos. Responda esta mensagem com as palavras na ordem. Equipe de Segurança 🔒",
    "isScam": true,
    "explanation": "Carteira de bitcoin não tem central que “bloqueia” nada, e ninguém legítimo pede as 12 palavras. Quem recebe as palavras leva tudo em minutos.",
    "signals": [
      "Pede as 12 palavras",
      "Contato veio de lá para cá",
      "Prazo curto e ameaça de bloqueio",
      "Selo ✅ no nome não prova nada"
    ]
  },
  {
    "id": "rendimento-garantido",
    "channel": "instagram",
    "from": "invest.cripto.mestre",
    "message": "🚀 Meu robô de arbitragem rende 12% AO MÊS, garantido em contrato! Já são 3.000 alunos lucrando. Entra com R$ 1.000 e em 1 ano você tem mais que o triplo. Últimas 5 vagas da turma de hoje 🔥 Chama no direct!",
    "isScam": true,
    "explanation": "Lucro alto, fixo e “garantido” é a marca das pirâmides: os primeiros recebem com o dinheiro dos que entram depois, até tudo desabar. Nenhum investimento honesto garante 12% ao mês.",
    "signals": [
      "Lucro garantido e alto demais",
      "Escassez falsa (“últimas vagas”)",
      "Promessa de ficar rico rápido"
    ]
  },
  {
    "id": "live-dobro",
    "channel": "site",
    "from": "live-doacao-btc.example",
    "message": "🔴 AO VIVO: “Evento oficial de doação de BTC”. Na tela, um bilionário famoso fala sobre o futuro do dinheiro. Embaixo, um QR code: “Para celebrar, mande de 0,001 a 1 BTC para este endereço e receba O DOBRO de volta na hora! Promoção válida só durante a live.”",
    "isScam": true,
    "explanation": "É um vídeo antigo ou um deepfake feito com inteligência artificial. Ninguém devolve o dobro: tudo o que você mandar vai direto para o golpista, e não tem volta.",
    "signals": [
      "“Mande 1 e receba 2”",
      "Pessoa famosa que não confirma nada em canal oficial",
      "Pressa: “só durante a live”"
    ]
  },
  {
    "id": "numero-novo",
    "channel": "whatsapp",
    "from": "+55 11 9xxxx-xxxx (foto da sua prima)",
    "message": "Oi!! Troquei de número, salva esse 😘 Tô numa correria, meu app do banco travou. Consegue me fazer um PIX de R$ 850 agora? Amanhã cedinho te devolvo, juro! Ah, e me manda aquelas palavras do seu presente de Natal, quero ver se a minha é igual 🎄",
    "isScam": true,
    "explanation": "Golpe do “número novo”: a foto de perfil é copiada. Ligue para o número antigo antes de qualquer coisa. E ninguém, nem parente de verdade, precisa das suas palavras.",
    "signals": [
      "Número desconhecido com foto conhecida",
      "Pedido de dinheiro urgente",
      "Pede as palavras do presente"
    ]
  },
  {
    "id": "site-falso-anuncio",
    "channel": "site",
    "from": "carteira-bitcoin-oficial.example",
    "message": "Você pesquisou o nome da sua carteira e clicou no primeiro resultado, marcado como “Patrocinado”. O site é idêntico ao original e mostra: “Atualização obrigatória! Para continuar usando sua carteira, digite suas 12 palavras abaixo e clique em Sincronizar.”",
    "isScam": true,
    "explanation": "Golpistas pagam anúncios para aparecer antes do site verdadeiro. Nenhum site precisa das suas palavras para “sincronizar” ou “atualizar” carteira nenhuma.",
    "signals": [
      "Anúncio patrocinado no lugar do site oficial",
      "Domínio estranho",
      "Pede as 12 palavras num site"
    ]
  },
  {
    "id": "airdrop",
    "channel": "email",
    "from": "Bitcoin Rewards <premios@btc-rewards.example>",
    "message": "🎉 PARABÉNS! Sua carteira foi sorteada no Airdrop de Natal e tem 0,5 BTC esperando por você! Para resgatar, conecte sua carteira em resgate-btc.example e confirme a frase de recuperação. Oferta expira em 24h.",
    "isScam": true,
    "explanation": "Ninguém sorteia bitcoin para desconhecidos. O “prêmio” é a isca: para resgatar, você entrega as chaves e perde o que tem.",
    "signals": [
      "Prêmio que você não pediu",
      "Pede para “conectar” a carteira e digitar as palavras",
      "Prazo de 24 horas"
    ]
  },
  {
    "id": "romance-plataforma",
    "channel": "whatsapp",
    "from": "Júlia 🌸",
    "message": "Bom dia, querido! ☀️ Lembra da plataforma que te falei? Hoje fiz mais 18% 😍 Abri uma conta pra você em lucro-facil.example, só falta depositar. E aquele seu saque? Eles disseram que só libera depois de pagar a taxa de imposto de 20%, é normal, eu também paguei 😉",
    "isScam": true,
    "explanation": "É o golpe do romance (pig butchering): a pessoa ganha a sua confiança por semanas e te leva para uma plataforma falsa. O saldo na tela não existe, e as “taxas para sacar” nunca acabam.",
    "signals": [
      "Pessoa que você só conhece pela internet",
      "Lucros diários impressionantes",
      "Taxa para conseguir sacar"
    ]
  },
  {
    "id": "recuperacao",
    "channel": "instagram",
    "from": "Dr. Cripto Recuperações ⚖️",
    "message": "Vi seu comentário dizendo que caiu num golpe. 😔 Nossa equipe de hackers éticos já recuperou mais de R$ 40 milhões em cripto! Para iniciar o rastreamento da sua carteira, basta pagar a taxa de R$ 1.500. Resultado garantido em 72h.",
    "isScam": true,
    "explanation": "Golpe da recuperação: mira quem já foi vítima. Transações em bitcoin não podem ser desfeitas, e quem cobra adiantado para “recuperar” só quer mais dinheiro.",
    "signals": [
      "Promete reverter o irreversível",
      "Taxa adiantada",
      "Te procurou depois de você comentar o golpe"
    ]
  },
  {
    "id": "hardware-palavras-prontas",
    "channel": "pessoalmente",
    "from": "Encomenda de um marketplace",
    "message": "Chegou a carteira física que você comprou num marketplace, por um preço ótimo. Dentro da caixa, já aberta, tem um cartão com 24 palavras impressas e um bilhete: “Sua carteira já está configurada! Use estas palavras como backup e deposite à vontade.”",
    "isScam": true,
    "explanation": "Uma carteira de verdade sempre gera palavras novas na sua frente. Se elas vieram prontas, quem preparou o cartão tem uma cópia e vai levar o que você depositar. Compre direto do fabricante.",
    "signals": [
      "Palavras já vêm prontas",
      "Caixa aberta ou violada",
      "Comprado fora do fabricante"
    ]
  },
  {
    "id": "acesso-remoto",
    "channel": "telefone",
    "from": "Ligação: “Central de Segurança da Corretora”",
    "message": "Uma voz muito educada diz que houve uma tentativa de invasão na sua conta da corretora e que, para proteger seu dinheiro, você precisa instalar agora um aplicativo de “acesso remoto” para o técnico fazer a “blindagem”. Ele pede para você não desligar e não comentar com ninguém.",
    "isScam": true,
    "explanation": "Com acesso remoto, o golpista controla o seu aparelho e faz as transferências ele mesmo. Desligue e, se ficar preocupado, entre você mesmo no app oficial ou fale com a empresa pelos canais oficiais.",
    "signals": [
      "Ligação inesperada com urgência",
      "Pede para instalar programa de acesso remoto",
      "Pede sigilo"
    ]
  },
  {
    "id": "amigo-pede-endereco",
    "channel": "whatsapp",
    "from": "Pedro (amigo da escola, número de sempre)",
    "message": "Fala! Perdi a aposta do jogo ontem, kkk 😅 Me manda seu endereço de bitcoin que eu te pago os 5 mil sats que te devo.",
    "isScam": false,
    "explanation": "Normal! Para alguém te mandar sats, basta o seu endereço de recebimento, que é público, como um número de conta. Só não mande as palavras, que ninguém precisa.",
    "signals": [
      "Pede só o endereço (público), nunca as palavras",
      "Pessoa conhecida, no número de sempre",
      "Ninguém está pedindo dinheiro de você"
    ]
  },
  {
    "id": "app-cria-palavras",
    "channel": "app",
    "from": "App de carteira que você baixou da loja oficial",
    "message": "Você tocou em “Criar nova carteira”. O app mostra 12 palavras e diz: “Escreva estas palavras em papel, na ordem, e guarde em local seguro. Não tire foto. Na próxima tela, vamos pedir algumas delas para confirmar que você anotou certo.”",
    "isScam": false,
    "explanation": "É exatamente assim que uma carteira séria funciona: ela gera palavras NOVAS no seu aparelho, pede para você anotar no papel e confere se anotou certo. As palavras não saem do seu celular.",
    "signals": [
      "Foi você que pediu para criar a carteira",
      "Palavras novas, geradas na hora",
      "Orienta a anotar no papel, sem foto"
    ]
  },
  {
    "id": "codigo-2fa-login-proprio",
    "channel": "app",
    "from": "App oficial da sua corretora",
    "message": "Você acabou de abrir o app oficial da corretora e digitou sua senha. Aparece a tela: “Digite o código de 6 dígitos do seu aplicativo autenticador para entrar.”",
    "isScam": false,
    "explanation": "Legítimo: foi VOCÊ quem iniciou o login, no app oficial, e o código vai para o próprio app. Golpe seria alguém te ligar ou mandar mensagem pedindo esse código.",
    "signals": [
      "Você mesmo iniciou o login",
      "Dentro do app oficial",
      "Ninguém está pedindo para você ditar o código"
    ]
  },
  {
    "id": "mempool-endereco-publico",
    "channel": "site",
    "from": "mempool.space",
    "message": "Você digitou mempool.space no navegador, colou o endereço bc1q... que está no seu cartão-cofre e apareceu o saldo e o histórico de transações. O site não pediu login, senha nem palavras.",
    "isScam": false,
    "explanation": "Normal: o endereço é público e serve justamente para consultar o saldo. Ver o saldo não dá poder nenhum sobre o dinheiro. Só as 12 palavras dão, e elas não são digitadas em site nenhum.",
    "signals": [
      "Usa só o endereço, que é público",
      "Site digitado por você, não clicado em anúncio",
      "Não pede palavras nem senha"
    ]
  },
  {
    "id": "saque-teste-corretora",
    "channel": "app",
    "from": "App oficial da corretora",
    "message": "Você está sacando bitcoin para a sua carteira. A tela mostra: “Rede: Bitcoin. Endereço de destino: bc1q...k7p2. Confira o endereço com atenção: transações na blockchain não podem ser revertidas. Taxa de saque: 2.000 sats.”",
    "isScam": false,
    "explanation": "Tudo certo: foi você quem iniciou o saque, a rede é Bitcoin e o próprio app pede para conferir o endereço. Confira começo e fim e, na primeira vez, mande um valor pequeno.",
    "signals": [
      "Você iniciou a operação",
      "Pede para conferir o endereço",
      "Não pede palavras nem pressa"
    ]
  }
];

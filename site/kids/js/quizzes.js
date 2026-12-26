// =============================================================
// QUIZZES DA VERSÃO KIDS — todas as perguntas dos quizzes num arquivo só.
// Cada missão tem o seu bloco, separado por uma linha
//   // ===== Missão N: título =====
// O formato é igual ao dos adultos (site/js/quizzes.js): para cada missão,
// id, missionSlug, title, passPct (porcentagem mínima para passar) e
// questions (cada pergunta: id, prompt, options [{ id, text }],
// correctOptionId e explanation). A missão 10 (Continue explorando) não tem quiz.
// É JavaScript puro: cuidado com as vírgulas e as aspas. Depois de editar,
// recarregue a página. Veja docs/COMO-USAR-KIDS.md.
// =============================================================
window.B2M_QUIZZES = {
  // ===== Missão 1: Você ganhou bitcoin! =====
  "seu-presente": {
    "id": "seu-presente",
    "missionSlug": "seu-presente",
    "title": "Quiz: você ganhou bitcoin!",
    "passPct": 60,
    "questions": [
      {
        "id": "q1",
        "prompt": "Quem guarda o envelope lacrado com as 12 palavras?",
        "options": [
          { "id": "a", "text": "Eu levo na mochila para mostrar aos amigos." },
          { "id": "b", "text": "Meus pais ou responsáveis, num lugar seguro." },
          { "id": "c", "text": "Fica preso na porta da geladeira." }
        ],
        "correctOptionId": "b",
        "explanation": "O cofre é seu, mas o envelope fica guardado com seus pais ou responsáveis até você crescer."
      },
      {
        "id": "q2",
        "prompt": "Um personagem de jogo pede as palavras do seu cofre em troca de um prêmio. O que você faz?",
        "options": [
          { "id": "a", "text": "Conto, porque o prêmio é muito legal." },
          { "id": "b", "text": "Conto só a metade das palavras." },
          { "id": "c", "text": "Não conto nada e chamo um adulto de confiança." }
        ],
        "correctOptionId": "c",
        "explanation": "Quem pede as palavras está tentando dar um golpe. O certo é chamar um adulto de confiança."
      },
      {
        "id": "q3",
        "prompt": "O cartão de boas-vindas, com o seu nome, abre o seu cofre de bitcoin?",
        "options": [
          { "id": "a", "text": "Não. Ele só tem o seu nome, as regras e o QR code do site." },
          { "id": "b", "text": "Sim, ele é a chave do cofre." },
          { "id": "c", "text": "Sim, se eu apontar a câmera para o QR code duas vezes." }
        ],
        "correctOptionId": "a",
        "explanation": "O cartão de boas-vindas só traz você até este site. Quem abre o cofre são as 12 palavras do envelope lacrado."
      },
      {
        "id": "q4",
        "prompt": "Por que as 12 palavras ficam lacradas no envelope?",
        "options": [
          { "id": "a", "text": "Porque elas apagam sozinhas se alguém olhar." },
          { "id": "b", "text": "Porque são palavras difíceis de falar." },
          { "id": "c", "text": "Porque quem vê as palavras pode levar as moedas." }
        ],
        "correctOptionId": "c",
        "explanation": "As palavras são a chave do cofre. Quem vê a chave consegue abrir, por isso o envelope fica lacrado."
      },
      {
        "id": "q5",
        "prompt": "O preço do bitcoin caiu bastante este mês. O que faz mais sentido?",
        "options": [
          { "id": "a", "text": "Ficar triste e querer vender tudo correndo." },
          { "id": "b", "text": "Ficar tranquilo: o bitcoin é para guardar por muitos anos." },
          { "id": "c", "text": "Ligar para o gerente do Bitcoin e pedir ajuda." }
        ],
        "correctOptionId": "b",
        "explanation": "O preço sobe e desce como uma montanha-russa. O seu bitcoin é para guardar até você crescer, e o Bitcoin não tem gerente."
      }
    ]
  },

  // ===== Missão 2: O que é dinheiro? =====
  "dinheiro": {
    "id": "dinheiro",
    "missionSlug": "dinheiro",
    "title": "Quiz: o que é dinheiro?",
    "passPct": 60,
    "questions": [
      {
        "id": "q1",
        "prompt": "Como se chama trocar uma coisa por outra, sem usar dinheiro?",
        "options": [
          { "id": "a", "text": "Escambo." },
          { "id": "b", "text": "Mesada." },
          { "id": "c", "text": "Pix." }
        ],
        "correctOptionId": "a",
        "explanation": "Escambo é trocar uma coisa por outra, como fazemos com figurinhas."
      },
      {
        "id": "q2",
        "prompt": "Por que folha de árvore não seria um bom dinheiro?",
        "options": [
          { "id": "a", "text": "Porque é verde demais." },
          { "id": "b", "text": "Porque é pesada demais." },
          { "id": "c", "text": "Porque qualquer um pega mais no quintal." }
        ],
        "correctOptionId": "c",
        "explanation": "Um bom dinheiro é difícil de fazer mais. Se fosse só pegar no quintal, ele não valeria quase nada."
      },
      {
        "id": "q3",
        "prompt": "Quem cuida do real, o dinheiro do Brasil?",
        "options": [
          { "id": "a", "text": "O dono da padaria." },
          { "id": "b", "text": "O Banco Central." },
          { "id": "c", "text": "A diretora da escola." }
        ],
        "correctOptionId": "b",
        "explanation": "O Banco Central cuida do real, e a Casa da Moeda fabrica as notas e as moedas."
      },
      {
        "id": "q4",
        "prompt": "Com R$ 10 você comprava duas bolas de sorvete. Anos depois, os mesmos R$ 10 compram só uma. Como se chama isso?",
        "options": [
          { "id": "a", "text": "Promoção." },
          { "id": "b", "text": "Troco." },
          { "id": "c", "text": "Inflação." }
        ],
        "correctOptionId": "c",
        "explanation": "Inflação é quando os preços sobem e o mesmo dinheiro compra menos. É o sorvete que encolhe."
      },
      {
        "id": "q5",
        "prompt": "Qual destas coisas ajuda um dinheiro a ser bom?",
        "options": [
          { "id": "a", "text": "Estragar rápido, para a gente gastar logo." },
          { "id": "b", "text": "Ser difícil de fazer mais e não estragar." },
          { "id": "c", "text": "Ser tão grande que não cabe no bolso." }
        ],
        "correctOptionId": "b",
        "explanation": "Um bom dinheiro é difícil de fazer mais, não estraga, dá para dividir e é fácil de carregar."
      }
    ]
  },

  // ===== Missão 3: Bitcoin: o dinheiro da internet =====
  "bitcoin": {
    "id": "bitcoin",
    "missionSlug": "bitcoin",
    "title": "Quiz: o dinheiro da internet",
    "passPct": 60,
    "questions": [
      {
        "id": "q1",
        "prompt": "O que é o bitcoin?",
        "options": [
          { "id": "a", "text": "Um videogame novo." },
          { "id": "b", "text": "Um banco com agência na cidade." },
          { "id": "c", "text": "Um dinheiro digital que vai de pessoa para pessoa pela internet." }
        ],
        "correctOptionId": "c",
        "explanation": "O bitcoin é um dinheiro da internet que vai direto de uma pessoa para outra, sem banco no meio."
      },
      {
        "id": "q2",
        "prompt": "Quantos bitcoins vão existir, no máximo?",
        "options": [
          { "id": "a", "text": "21 milhões, e nem um a mais." },
          { "id": "b", "text": "Infinitos: dá para fabricar mais quando quiser." },
          { "id": "c", "text": "Só 100." }
        ],
        "correctOptionId": "a",
        "explanation": "O Bitcoin tem uma regra que todo mundo confere: nunca vão existir mais de 21 milhões de bitcoins."
      },
      {
        "id": "q3",
        "prompt": "Como se chamam os pedacinhos de um bitcoin?",
        "options": [
          { "id": "a", "text": "Centavos." },
          { "id": "b", "text": "Satoshis, ou sats." },
          { "id": "c", "text": "Bitinhos." }
        ],
        "correctOptionId": "b",
        "explanation": "Um bitcoin tem 100 milhões de satoshis. O nome é uma homenagem a Satoshi Nakamoto, o criador do Bitcoin."
      },
      {
        "id": "q4",
        "prompt": "Quem manda no Bitcoin?",
        "options": [
          { "id": "a", "text": "Ninguém sozinho: milhares de computadores conferem as mesmas regras." },
          { "id": "b", "text": "O presidente do Bitcoin." },
          { "id": "c", "text": "O banco mais rico do mundo." }
        ],
        "correctOptionId": "a",
        "explanation": "O Bitcoin não tem dono nem presidente. Milhares de computadores seguem as mesmas regras e conferem tudo."
      },
      {
        "id": "q5",
        "prompt": "Você tem alguns milhares de sats, mas não tem um bitcoin inteiro. Isso é bitcoin de verdade?",
        "options": [
          { "id": "a", "text": "Não. Só vale se for um bitcoin inteiro." },
          { "id": "b", "text": "Não. Sats são só pontos de jogo." },
          { "id": "c", "text": "Sim! Sats são pedacinhos de bitcoin de verdade." }
        ],
        "correctOptionId": "c",
        "explanation": "Ninguém precisa de um bitcoin inteiro. Assim como centavos são pedacinhos do real, sats são pedacinhos do bitcoin."
      }
    ]
  },

  // ===== Missão 4: O caderno gigante =====
  "como-funciona": {
    "id": "como-funciona",
    "missionSlug": "como-funciona",
    "title": "Quiz: o caderno gigante",
    "passPct": 60,
    "questions": [
      {
        "id": "q1",
        "prompt": "O que é a blockchain do Bitcoin?",
        "options": [
          { "id": "a", "text": "Um jogo de blocos de montar." },
          { "id": "b", "text": "Um caderno com todas as transações, copiado por milhares de computadores." },
          { "id": "c", "text": "Uma corrente de metal que tranca o cofre." }
        ],
        "correctOptionId": "b",
        "explanation": "A blockchain é o caderno gigante do Bitcoin. Milhares de computadores guardam uma cópia e conferem tudo."
      },
      {
        "id": "q2",
        "prompt": "Mais ou menos de quanto em quanto tempo sai um bloco novo?",
        "options": [
          { "id": "a", "text": "A cada 10 minutos, em média." },
          { "id": "b", "text": "Uma vez por ano." },
          { "id": "c", "text": "Só no Natal." }
        ],
        "correctOptionId": "a",
        "explanation": "Sai uma página nova a cada 10 minutos, em média. Às vezes demora um pouco mais, às vezes menos."
      },
      {
        "id": "q3",
        "prompt": "Você troca uma letra de um texto. O que acontece com o hash, a impressão digital dele?",
        "options": [
          { "id": "a", "text": "Fica igualzinho." },
          { "id": "b", "text": "Some para sempre." },
          { "id": "c", "text": "Muda inteiro." }
        ],
        "correctOptionId": "c",
        "explanation": "Uma letrinha diferente já muda a impressão digital inteira. É assim que o Bitcoin percebe qualquer rasura."
      },
      {
        "id": "q4",
        "prompt": "Alguém apaga uma linha só na própria cópia do caderno. O que acontece?",
        "options": [
          { "id": "a", "text": "Todo mundo passa a acreditar nessa cópia." },
          { "id": "b", "text": "As outras cópias mostram a verdade, e a trapaça não funciona." },
          { "id": "c", "text": "O caderno inteiro desaparece." }
        ],
        "correctOptionId": "b",
        "explanation": "Como milhares de computadores têm uma cópia, mudar uma só não engana ninguém."
      },
      {
        "id": "q5",
        "prompt": "O que os mineradores fazem?",
        "options": [
          { "id": "a", "text": "Disputam um jogo de adivinhação para escrever a próxima página do caderno." },
          { "id": "b", "text": "Cavam buracos na terra para achar moedas de bitcoin." },
          { "id": "c", "text": "Decidem sozinhos quem pode usar bitcoin." }
        ],
        "correctOptionId": "a",
        "explanation": "Os mineradores são computadores que procuram um número especial. Quem acha primeiro escreve o bloco e ganha um prêmio."
      }
    ]
  },

  // ===== Missão 5: O cofre das 12 palavras =====
  "chaves-e-carteiras": {
    "id": "chaves-e-carteiras",
    "missionSlug": "chaves-e-carteiras",
    "title": "Quiz: o cofre das 12 palavras",
    "passPct": 60,
    "questions": [
      {
        "id": "q1",
        "prompt": "Quem guarda o envelope com as 12 palavras do seu presente?",
        "options": [
          { "id": "a", "text": "Eu, dentro da mochila da escola." },
          { "id": "b", "text": "Meus pais ou responsáveis, num lugar seguro." },
          { "id": "c", "text": "Fica em cima da mesa da sala, para não perder." }
        ],
        "correctOptionId": "b",
        "explanation": "O cofre é seu, mas o envelope fica guardado com seus pais ou responsáveis até você crescer."
      },
      {
        "id": "q2",
        "prompt": "Alguém pede as suas 12 palavras num jogo on-line. O que você faz?",
        "options": [
          { "id": "a", "text": "Não conto e chamo um adulto de confiança." },
          { "id": "b", "text": "Conto só as três primeiras palavras." },
          { "id": "c", "text": "Conto, se a pessoa parecer legal." }
        ],
        "correctOptionId": "a",
        "explanation": "Se alguém pedir suas palavras, é golpe. Conte para um adulto de confiança."
      },
      {
        "id": "q3",
        "prompt": "Qual destas coisas pode ser mostrada para alguém te mandar bitcoin?",
        "options": [
          { "id": "a", "text": "As 12 palavras." },
          { "id": "b", "text": "Uma foto do envelope aberto." },
          { "id": "c", "text": "O endereço da carteira." }
        ],
        "correctOptionId": "c",
        "explanation": "O endereço é como a fenda da caixa de vidro: serve para colocar moedas, e ninguém tira nada com ele."
      },
      {
        "id": "q4",
        "prompt": "O celular com a carteira caiu na piscina. O que acontece com as moedas?",
        "options": [
          { "id": "a", "text": "Elas afundaram junto com o celular." },
          { "id": "b", "text": "Continuam anotadas no caderno gigante. Com as 12 palavras, dá para abrir a carteira em outro aparelho." },
          { "id": "c", "text": "O banco do bitcoin devolve tudo depois de uma semana." }
        ],
        "correctOptionId": "b",
        "explanation": "A carteira guarda chaves, não moedas. As moedas ficam anotadas no caderno gigante do Bitcoin."
      },
      {
        "id": "q5",
        "prompt": "Por que ninguém consegue levar o seu bitcoin adivinhando as 12 palavras?",
        "options": [
          { "id": "a", "text": "Porque as palavras mudam sozinhas toda noite." },
          { "id": "b", "text": "Porque as palavras ficam escondidas dentro da internet." },
          { "id": "c", "text": "Porque existem jeitos demais de sortear 12 palavras: na prática, ninguém acerta." }
        ],
        "correctOptionId": "c",
        "explanation": "Ninguém adivinha as palavras. O perigo de verdade é alguém ver o envelope, por isso ele fica bem guardado."
      }
    ]
  },

  // ===== Missão 6: Mandar e receber =====
  "enviar-e-receber": {
    "id": "enviar-e-receber",
    "missionSlug": "enviar-e-receber",
    "title": "Quiz: mandar e receber",
    "passPct": 60,
    "questions": [
      {
        "id": "q1",
        "prompt": "Seu tio quer te mandar bitcoin. O que ele precisa receber?",
        "options": [
          { "id": "a", "text": "As 12 palavras do envelope." },
          { "id": "b", "text": "O endereço da carteira." },
          { "id": "c", "text": "A senha do tablet." }
        ],
        "correctOptionId": "b",
        "explanation": "Para receber, basta o endereço. É como dar o endereço da sua casa para receber uma carta."
      },
      {
        "id": "q2",
        "prompt": "Depois que o bitcoin é enviado e confirmado, dá para desfazer?",
        "options": [
          { "id": "a", "text": "Sim, é só apertar o botão de desfazer." },
          { "id": "b", "text": "Sim, o banco do bitcoin devolve." },
          { "id": "c", "text": "Não. Por isso é preciso conferir antes de mandar." }
        ],
        "correctOptionId": "c",
        "explanation": "É como a carta que caiu na caixa do correio: não dá para pegar de volta. Por isso a gente confere antes."
      },
      {
        "id": "q3",
        "prompt": "Mais ou menos de quanto em quanto tempo sai um bloco novo?",
        "options": [
          { "id": "a", "text": "A cada 10 minutos, em média." },
          { "id": "b", "text": "Uma vez por mês." },
          { "id": "c", "text": "A cada 10 segundos, sempre igual." }
        ],
        "correctOptionId": "a",
        "explanation": "O caminhão do bloco sai a cada 10 minutos, em média. Às vezes antes, às vezes depois."
      },
      {
        "id": "q4",
        "prompt": "Antes de mandar bitcoin, o que é bom conferir no endereço colado?",
        "options": [
          { "id": "a", "text": "Só a cor do QR code." },
          { "id": "b", "text": "O começo e o fim, comparando com o endereço certo." },
          { "id": "c", "text": "Nada: copiar e colar nunca dá erro." }
        ],
        "correctOptionId": "b",
        "explanation": "Existem vírus que trocam o endereço na hora de colar. Conferir o começo e o fim pega a troca."
      },
      {
        "id": "q5",
        "prompt": "A taxa é como o selo da carta. Do que ela depende mais?",
        "options": [
          { "id": "a", "text": "De quanto dinheiro você manda: mais dinheiro, selo mais caro." },
          { "id": "b", "text": "Do dia da semana: no domingo é de graça." },
          { "id": "c", "text": "Do espaço que o envio ocupa e do tamanho da fila." }
        ],
        "correctOptionId": "c",
        "explanation": "O caminhão do bloco tem pouco espaço. Quando a fila está grande, o selo fica mais caro."
      }
    ]
  },

  // ===== Missão 7: Como se consegue bitcoin? =====
  "comprar-e-vender": {
    "id": "comprar-e-vender",
    "missionSlug": "comprar-e-vender",
    "title": "Quiz: como se consegue bitcoin?",
    "passPct": 60,
    "questions": [
      {
        "id": "q1",
        "prompt": "Quem pode comprar bitcoin numa loja de bitcoin?",
        "options": [
          { "id": "a", "text": "Qualquer criança, sozinha, no celular." },
          { "id": "b", "text": "Um adulto, com documento." },
          { "id": "c", "text": "Só quem trabalha num banco." }
        ],
        "correctOptionId": "b",
        "explanation": "As lojas sérias pedem documento. Por isso, comprar é sempre com um adulto."
      },
      {
        "id": "q2",
        "prompt": "Qual destes é um jeito legal de conseguir bitcoin?",
        "options": [
          { "id": "a", "text": "Ganhar de presente, como você ganhou." },
          { "id": "b", "text": "Pedir as 12 palavras de um amigo." },
          { "id": "c", "text": "Tirar uma foto de um bitcoin na internet." }
        ],
        "correctOptionId": "a",
        "explanation": "Ganhar de presente é um ótimo jeito. Também dá para trabalhar, poupar e, com um adulto, comprar. Pedir as palavras de alguém é golpe."
      },
      {
        "id": "q3",
        "prompt": "Um vídeo promete: “dobre o seu bitcoin em um dia!”. O que é isso?",
        "options": [
          { "id": "a", "text": "Um presente de verdade." },
          { "id": "b", "text": "Um truque que sempre funciona." },
          { "id": "c", "text": "Um golpe! É hora de chamar um adulto de confiança." }
        ],
        "correctOptionId": "c",
        "explanation": "Promessa de dinheiro fácil e rápido é armadilha. Ter calma é um superpoder."
      },
      {
        "id": "q4",
        "prompt": "Um adulto comprou bitcoin numa loja. O que é mais seguro fazer depois?",
        "options": [
          { "id": "a", "text": "Deixar lá para sempre, porque loja nunca fecha." },
          { "id": "b", "text": "Mandar para a carteira da família, conferindo o endereço." },
          { "id": "c", "text": "Mandar as 12 palavras para a loja guardar." }
        ],
        "correctOptionId": "b",
        "explanation": "Chave que não é sua, bitcoin que não é seu. Na carteira da família, a chave é de vocês."
      },
      {
        "id": "q5",
        "prompt": "Alguém compra R$ 10 de bitcoin todo mês. Quando o preço cai, o que acontece?",
        "options": [
          { "id": "a", "text": "Os mesmos R$ 10 compram mais sats." },
          { "id": "b", "text": "Os mesmos R$ 10 compram menos sats." },
          { "id": "c", "text": "Não dá para comprar quando o preço cai." }
        ],
        "correctOptionId": "a",
        "explanation": "Com o preço mais baixo, o mesmo dinheiro compra mais pedacinhos. É o jeito pouquinho e sempre."
      }
    ]
  },

  // ===== Missão 8: Detetive anti-golpe =====
  // (acertar TODAS as perguntas dá a conquista "Detetive anti-golpe")
  "golpes": {
    "id": "golpes",
    "missionSlug": "golpes",
    "title": "Quiz: detetive anti-golpe",
    "passPct": 60,
    "questions": [
      {
        "id": "q1",
        "prompt": "No chat do jogo, alguém diz: “Sou do suporte. Me mande suas 12 palavras.” O que é isso?",
        "options": [
          { "id": "a", "text": "Uma ajuda normal do jogo." },
          { "id": "b", "text": "Golpe! Ninguém de verdade pede as suas palavras." },
          { "id": "c", "text": "Um jeito fácil de ganhar mais moedas." }
        ],
        "correctOptionId": "b",
        "explanation": "Suporte de verdade nunca pede palavras nem senha. Quem pede é golpista."
      },
      {
        "id": "q2",
        "prompt": "Se alguém pedir as suas palavras, o que você faz?",
        "options": [
          { "id": "a", "text": "Mando só a metade das palavras, para garantir." },
          { "id": "b", "text": "Peço o envelope para os meus pais e mostro." },
          { "id": "c", "text": "Não mando nada e conto para um adulto de confiança." }
        ],
        "correctOptionId": "c",
        "explanation": "Nem uma palavra, nem metade! Contar para um adulto de confiança é sempre a jogada certa."
      },
      {
        "id": "q3",
        "prompt": "Uma mensagem diz: “Você ganhou bitcoin grátis! Corra, é só hoje!” Qual é o sinal de golpe?",
        "options": [
          { "id": "a", "text": "A pressa e o prêmio grátis." },
          { "id": "b", "text": "Nenhum, porque prêmio grátis na internet é sempre verdade." },
          { "id": "c", "text": "Nenhum, porque a mensagem é bem educada." }
        ],
        "correctOptionId": "a",
        "explanation": "Pressa e prêmio grátis são duas bandeiras vermelhas juntas. Golpista também sabe ser educado!"
      },
      {
        "id": "q4",
        "prompt": "Chega uma mensagem com a foto do seu primo: “Troquei de número! Me manda aquelas palavras do presente?” O que fazer?",
        "options": [
          { "id": "a", "text": "Mandar, porque a foto é do primo e ele é da família." },
          { "id": "b", "text": "Perguntar qual é a cor do envelope antes de mandar." },
          { "id": "c", "text": "Não mandar e pedir para um adulto ligar no número antigo do primo." }
        ],
        "correctOptionId": "c",
        "explanation": "Qualquer um pode copiar a foto de alguém. E ninguém da família precisa das suas palavras, nunca."
      },
      {
        "id": "q5",
        "prompt": "Um vídeo mostra um famoso dizendo: “Mande 1 bitcoin e eu devolvo 2!” O que é mais provável?",
        "options": [
          { "id": "a", "text": "Ele é generoso e vai devolver o dobro mesmo." },
          { "id": "b", "text": "É golpe: quem manda não recebe nada de volta." },
          { "id": "c", "text": "Só funciona para quem mandar bem rápido." }
        ],
        "correctOptionId": "b",
        "explanation": "O vídeo é falso, às vezes feito com inteligência artificial. E no Bitcoin não tem botão de desfazer."
      }
    ]
  },

  // ===== Missão 9: Quando eu crescer =====
  "independencia": {
    "id": "independencia",
    "missionSlug": "independencia",
    "title": "Quiz: quando eu crescer",
    "passPct": 60,
    "questions": [
      {
        "id": "q1",
        "prompt": "O que quer dizer autocustódia?",
        "options": [
          { "id": "a", "text": "Guardar o próprio dinheiro, sem banco no meio." },
          { "id": "b", "text": "Deixar um desconhecido guardar o seu dinheiro." },
          { "id": "c", "text": "Gastar todo o dinheiro de uma vez." }
        ],
        "correctOptionId": "a",
        "explanation": "Autocustódia é uma palavra comprida para uma ideia simples: eu mesmo guardo."
      },
      {
        "id": "q2",
        "prompt": "Hoje, quem guarda o envelope com as 12 palavras do seu cofre?",
        "options": [
          { "id": "a", "text": "Eu, na mochila da escola." },
          { "id": "b", "text": "Meus pais ou responsáveis." },
          { "id": "c", "text": "Um amigo da internet." }
        ],
        "correctOptionId": "b",
        "explanation": "O cofre é seu, mas o envelope fica guardado com seus pais até você crescer."
      },
      {
        "id": "q3",
        "prompt": "O que é soberania no dinheiro?",
        "options": [
          { "id": "a", "text": "Ter um dinheiro que só um rei ou uma rainha pode usar." },
          { "id": "b", "text": "Poder imprimir bitcoin novo sempre que quiser." },
          { "id": "c", "text": "Ter um dinheiro que ninguém pode congelar ou imprimir mais." }
        ],
        "correctOptionId": "c",
        "explanation": "Ninguém tranca o seu cofre, e nunca vão existir mais de 21 milhões de bitcoins."
      },
      {
        "id": "q4",
        "prompt": "Quando você crescer, por que vai ganhar um cofre novo, com palavras novas?",
        "options": [
          { "id": "a", "text": "Porque o cofre do presente para de funcionar quando você faz 18 anos." },
          { "id": "b", "text": "Porque quem montou o cofre do presente viu as palavras." },
          { "id": "c", "text": "Porque as palavras do envelope mudam sozinhas com o tempo." }
        ],
        "correctOptionId": "b",
        "explanation": "Não é desconfiança de ninguém: quem conhece as palavras pode mexer nas moedas. No cofre novo, o segredo é só seu."
      },
      {
        "id": "q5",
        "prompt": "O preço do bitcoin caiu bastante nesta semana. O que faz quem pensa a longo prazo?",
        "options": [
          { "id": "a", "text": "Fica calmo: bitcoin é para guardar por muitos anos." },
          { "id": "b", "text": "Fica desesperado e vende tudo no mesmo dia." },
          { "id": "c", "text": "Pega dinheiro emprestado para comprar muito mais." }
        ],
        "correctOptionId": "a",
        "explanation": "O preço sobe e desce. Quem planta uma árvore não arranca a semente para ver se cresceu."
      }
    ]
  }
};

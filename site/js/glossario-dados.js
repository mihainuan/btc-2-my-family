// =============================================================
// DADOS DO SITE — é aqui que você edita textos "de dados":
// missões (lista), níveis, conquistas, quizzes, glossário, golpes,
// recursos e a tabela do IPCA. É JavaScript puro: cuidado com as
// vírgulas e as aspas. Depois de editar, recarregue a página.
// =============================================================
window.B2M_GLOSSARIO = [
  {
    "term": "Airdrop",
    "slug": "airdrop",
    "short": "Distribuição “grátis” de moedas ou tokens. No mundo do bitcoin, quase sempre é isca de golpe.",
    "long": "Airdrop é quando um projeto distribui moedas ou tokens de graça para atrair usuários. Golpistas adoram a ideia: mandam mensagens dizendo que você “ganhou” bitcoin e que, para resgatar, basta conectar a carteira ou digitar as 12 palavras. Ninguém sorteia bitcoin para desconhecidos. Se o prêmio pede as suas palavras, o prêmio é você.",
    "aliases": [
      "tokens grátis",
      "prêmio cripto"
    ],
    "related": [
      "phishing",
      "seed",
      "golpe-da-piramide"
    ],
    "missionSlug": "golpes"
  },
  {
    "term": "Alavancagem",
    "slug": "alavancagem",
    "short": "Operar com dinheiro emprestado para multiplicar ganhos e, principalmente, perdas.",
    "long": "Na alavancagem, a corretora empresta dinheiro para você apostar mais do que tem. Se o preço vai na direção certa, o ganho é multiplicado; se vai na errada, a perda também, e a corretora pode vender tudo automaticamente (“liquidação”). Com a volatilidade do bitcoin, é uma das formas mais rápidas de zerar uma conta. Este site recomenda distância.",
    "aliases": [
      "futuros",
      "margem",
      "trade alavancado"
    ],
    "related": [
      "volatilidade",
      "dca",
      "exchange"
    ],
    "missionSlug": "comprar-e-vender"
  },
  {
    "term": "Ataque de 51%",
    "slug": "ataque-51",
    "short": "Quando alguém controla a maior parte da mineração e tenta reescrever transações recentes.",
    "long": "Se um grupo controlasse mais da metade do poder de mineração do mundo, poderia tentar desfazer transações recentes suas (gastar o mesmo dinheiro duas vezes) ou atrasar a confirmação de outras. Mesmo assim, não conseguiria roubar bitcoins de carteiras alheias nem criar moedas fora das regras, porque os nós rejeitariam. No Bitcoin, montar esse ataque exigiria uma quantidade gigantesca de máquinas e energia, o que o torna caríssimo e pouco provável.",
    "aliases": [
      "51% attack"
    ],
    "related": [
      "mineracao",
      "prova-de-trabalho",
      "no",
      "confirmacao"
    ],
    "missionSlug": "como-funciona"
  },
  {
    "term": "Autocustódia",
    "slug": "autocustodia",
    "short": "Guardar o próprio bitcoin, com as chaves só com você, sem depender de empresa.",
    "long": "Autocustódia é ser o seu próprio banco: você guarda as 12 palavras e ninguém pode congelar, bloquear ou gastar os seus sats sem elas. É o contrário de deixar o bitcoin numa corretora. Traz liberdade e também responsabilidade: se perder as palavras, não há “esqueci minha senha”. O ditado da comunidade resume: chave que não é sua, bitcoin que não é seu.",
    "aliases": [
      "self-custody",
      "autocustodia"
    ],
    "related": [
      "custodia",
      "seed",
      "carteira",
      "chave-privada"
    ],
    "missionSlug": "independencia"
  },
  {
    "term": "Bech32",
    "slug": "bech32",
    "short": "O formato dos endereços que começam com bc1: só letras minúsculas e números, com detecção de erros.",
    "long": "Bech32 é o formato dos endereços SegWit nativos, que começam com “bc1q”. Ele usa só minúsculas e números, evita caracteres que se confundem (como “1”, “b”, “i” e “o” depois do prefixo) e tem um código de verificação capaz de detectar erros de digitação. A variação bech32m é usada nos endereços Taproot, que começam com “bc1p”.",
    "aliases": [
      "bech32m",
      "bc1"
    ],
    "related": [
      "endereco",
      "segwit",
      "taproot",
      "checksum"
    ],
    "missionSlug": "enviar-e-receber"
  },
  {
    "term": "BIP32",
    "slug": "bip32",
    "short": "Padrão que permite gerar, a partir de uma única seed, uma árvore praticamente infinita de chaves.",
    "long": "BIP32 define as carteiras “hierárquicas determinísticas” (HD). Em vez de guardar uma chave para cada endereço, a carteira guarda uma única semente e calcula todas as chaves a partir dela, sempre do mesmo jeito. É por isso que 12 palavras bastam para recuperar todos os seus endereços, passados e futuros. (“BIP” quer dizer Bitcoin Improvement Proposal, proposta de melhoria do Bitcoin.)",
    "aliases": [
      "carteira HD",
      "hierarchical deterministic"
    ],
    "related": [
      "seed",
      "derivacao",
      "bip39",
      "bip84"
    ],
    "missionSlug": "chaves-e-carteiras"
  },
  {
    "term": "BIP39",
    "slug": "bip39",
    "short": "Padrão que transforma um número aleatório gigante em 12 ou 24 palavras de uma lista de 2048.",
    "long": "BIP39 é o padrão das palavras de recuperação. Ele pega um número aleatório (128 bits para 12 palavras, 256 para 24), acrescenta uma pequena verificação (checksum) e divide o resultado em pedaços de 11 bits; cada pedaço vira uma palavra de uma lista oficial de 2048. Na lista em inglês, as 4 primeiras letras já identificam cada palavra. É o padrão usado no cartão-cofre do seu presente.",
    "aliases": [
      "mnemônico",
      "lista de palavras"
    ],
    "related": [
      "seed",
      "checksum",
      "entropia",
      "bip32",
      "passphrase"
    ],
    "missionSlug": "chaves-e-carteiras"
  },
  {
    "term": "BIP84",
    "slug": "bip84",
    "short": "O padrão de caminho de derivação (m/84'/0'/0') usado para os endereços bc1q.",
    "long": "BIP84 diz por qual “caminho” uma carteira HD deve derivar as chaves dos endereços SegWit nativos (bc1q...). O caminho padrão da primeira conta é m/84'/0'/0'. Quando você importa uma seed num app e ele pergunta o tipo de carteira, escolher “Native SegWit” significa seguir o BIP84. Se o caminho for outro, o app procura endereços diferentes e o saldo pode parecer zerado, mesmo com as palavras certas.",
    "aliases": [
      "native segwit",
      "m/84'/0'/0'"
    ],
    "related": [
      "derivacao",
      "bip32",
      "bech32",
      "segwit"
    ],
    "missionSlug": "independencia"
  },
  {
    "term": "Bitcoin e bitcoin",
    "slug": "bitcoin",
    "short": "Com B maiúsculo, a rede e o protocolo; com b minúsculo, a moeda (BTC).",
    "long": "Por convenção, “Bitcoin” com maiúscula é o sistema: a rede, as regras, o software. “bitcoin” com minúscula é a unidade de dinheiro que circula nessa rede, abreviada como BTC. Cada bitcoin se divide em 100 milhões de satoshis. O Bitcoin foi lançado em 3 de janeiro de 2009 e não tem dono, empresa ou sede: funciona por regras que milhares de computadores conferem.",
    "aliases": [
      "BTC"
    ],
    "related": [
      "satoshi",
      "blockchain",
      "satoshi-nakamoto",
      "escassez"
    ],
    "missionSlug": "bitcoin"
  },
  {
    "term": "Blockchain",
    "slug": "blockchain",
    "short": "O livro-caixa público do Bitcoin: uma corrente de blocos, cada um ligado ao anterior por um hash.",
    "long": "Blockchain é o registro de todas as transações de bitcoin desde 2009, organizado em blocos. Cada bloco carrega o hash do anterior, como um lacre: mudar qualquer coisa no passado quebraria todos os lacres seguintes. Milhares de nós guardam cópias idênticas e conferem cada novo bloco. É público: qualquer um pode consultar no mempool.space, mas sem saber quem é dono de cada endereço.",
    "aliases": [
      "cadeia de blocos"
    ],
    "related": [
      "bloco",
      "hash",
      "no",
      "genesis-block"
    ],
    "missionSlug": "como-funciona"
  },
  {
    "term": "Bloco",
    "slug": "bloco",
    "short": "Um “pacote” de transações confirmadas, adicionado à blockchain em média a cada 10 minutos.",
    "long": "Um bloco é um conjunto de transações que um minerador agrupou e “lacrou” com prova de trabalho. Ele inclui o hash do bloco anterior, o que forma a corrente. Em média sai um bloco a cada 10 minutos, e o minerador que o encontra recebe as moedas novas daquele bloco mais as taxas das transações incluídas.",
    "aliases": [
      "block"
    ],
    "related": [
      "blockchain",
      "mineracao",
      "confirmacao",
      "halving"
    ],
    "missionSlug": "como-funciona"
  },
  {
    "term": "Canal (Lightning)",
    "slug": "canal",
    "short": "Uma “conta conjunta” entre duas pessoas na Lightning, que permite pagamentos instantâneos entre elas.",
    "long": "Na Lightning Network, um canal é aberto com uma transação na blockchain que trava uma quantia entre duas partes. A partir daí, elas podem trocar pagamentos instantâneos, ajustando o saldo de cada lado, sem registrar cada pagamento na blockchain. Os canais se conectam em rede, e por isso dá para pagar alguém com quem você não tem canal direto. Muitas carteiras cuidam dos canais automaticamente.",
    "aliases": [
      "channel"
    ],
    "related": [
      "lightning",
      "invoice",
      "transacao"
    ],
    "missionSlug": "enviar-e-receber"
  },
  {
    "term": "Carteira",
    "slug": "carteira",
    "short": "O app ou aparelho que guarda as suas chaves e permite receber e enviar bitcoin.",
    "long": "Apesar do nome, a carteira não guarda moedas: guarda as chaves que provam que você pode gastá-las. Pode ser “quente” (app no celular ou computador, conectado à internet, prático para valores do dia a dia), “fria” (carteira de hardware ou papel, longe da internet, para guardar valores maiores) ou “custodial” (a empresa guarda as chaves por você). Se você tem as 12 palavras, pode recuperar a carteira em qualquer app compatível.",
    "aliases": [
      "wallet",
      "hot wallet",
      "cold wallet",
      "carteira de hardware",
      "hardware wallet"
    ],
    "related": [
      "seed",
      "chave-privada",
      "autocustodia",
      "custodia"
    ],
    "missionSlug": "chaves-e-carteiras"
  },
  {
    "term": "Chave privada",
    "slug": "chave-privada",
    "short": "O número secreto que autoriza gastar bitcoin. Quem tem a chave tem o dinheiro.",
    "long": "A chave privada é um número enorme e aleatório que funciona como a assinatura que autoriza gastar os bitcoins de um endereço. Ela nunca deve sair da sua carteira. Na prática, você não lida com ela diretamente: as 12 palavras geram todas as suas chaves privadas. Da chave privada sai a chave pública e dela o endereço, num caminho de mão única.",
    "aliases": [
      "private key"
    ],
    "related": [
      "chave-publica",
      "endereco",
      "seed",
      "derivacao"
    ],
    "missionSlug": "chaves-e-carteiras"
  },
  {
    "term": "Chave pública",
    "slug": "chave-publica",
    "short": "Calculada a partir da chave privada; serve para conferir assinaturas e gerar endereços.",
    "long": "A chave pública é derivada da chave privada por uma conta matemática fácil de fazer e praticamente impossível de desfazer. Ela permite que qualquer um confira que uma transação foi assinada pela chave privada certa, sem nunca conhecer essa chave. O endereço de recebimento é uma versão resumida (um hash) da chave pública.",
    "aliases": [
      "public key"
    ],
    "related": [
      "chave-privada",
      "endereco",
      "hash"
    ],
    "missionSlug": "chaves-e-carteiras"
  },
  {
    "term": "Checksum",
    "slug": "checksum",
    "short": "Um “dígito verificador” que detecta erros, como o último número do CPF.",
    "long": "Checksum é um pedaço de informação calculado a partir dos dados para conferir se nada foi digitado errado, como os dígitos verificadores do CPF. Nas 12 palavras, os últimos 4 bits da última palavra são um checksum: por isso nem toda combinação de 12 palavras é válida, e os apps avisam quando você erra uma. Os endereços bc1 também têm checksum.",
    "aliases": [
      "soma de verificação",
      "dígito verificador"
    ],
    "related": [
      "bip39",
      "bech32",
      "seed"
    ],
    "missionSlug": "chaves-e-carteiras"
  },
  {
    "term": "Confirmação",
    "slug": "confirmacao",
    "short": "Quando sua transação entra num bloco. Cada bloco seguinte soma mais uma confirmação.",
    "long": "Uma transação tem 1 confirmação quando é incluída num bloco; a cada novo bloco depois dele, ganha mais uma. Quanto mais confirmações, mais difícil seria desfazê-la. Para valores pequenos, 1 confirmação já é bastante; para valores grandes, muita gente espera 3 a 6. Cada bloco leva em média 10 minutos, mas pode variar bastante.",
    "aliases": [
      "confirmations"
    ],
    "related": [
      "bloco",
      "mempool",
      "transacao",
      "taxa"
    ],
    "missionSlug": "enviar-e-receber"
  },
  {
    "term": "Custódia",
    "slug": "custodia",
    "short": "Quando uma empresa guarda as chaves do seu bitcoin por você, como numa corretora.",
    "long": "Na custódia, você tem um saldo num app, mas quem controla as chaves é a empresa. É prático, mas você depende dela: se quebrar, travar saques, for hackeada ou bloquear sua conta, o bitcoin fica preso. Várias corretoras e plataformas já quebraram assim, levando o dinheiro de clientes. Por isso a recomendação é sacar para a sua carteira (autocustódia).",
    "aliases": [
      "carteira custodial",
      "custodial"
    ],
    "related": [
      "autocustodia",
      "exchange",
      "carteira"
    ],
    "missionSlug": "comprar-e-vender"
  },
  {
    "term": "DCA",
    "slug": "dca",
    "short": "Comprar o mesmo valor em datas fixas, sem tentar adivinhar o melhor momento.",
    "long": "DCA vem do inglês “dollar-cost averaging” (compra a preço médio). Em vez de tentar acertar o “momento certo”, você compra sempre o mesmo valor, por exemplo R$ 50 por mês. Quando o preço cai, o dinheiro compra mais sats; quando sobe, compra menos; no fim, você paga um preço médio. Não garante lucro, mas reduz a ansiedade e o risco de colocar tudo no pior dia.",
    "aliases": [
      "preço médio",
      "compra recorrente"
    ],
    "related": [
      "volatilidade",
      "hodl",
      "exchange"
    ],
    "missionSlug": "comprar-e-vender"
  },
  {
    "term": "Derivação",
    "slug": "derivacao",
    "short": "O cálculo que gera, a partir da seed, cada chave e endereço da carteira, sempre igual.",
    "long": "Derivação é o processo matemático que, partindo da seed, calcula as chaves e endereços de uma carteira HD seguindo um “caminho” (como m/84'/0'/0'/0/0). Como o cálculo é sempre o mesmo, qualquer app compatível que recebe as mesmas palavras e o mesmo caminho encontra os mesmos endereços. Se o caminho for diferente, os endereços também serão.",
    "aliases": [
      "caminho de derivação",
      "derivation path"
    ],
    "related": [
      "bip32",
      "bip84",
      "seed",
      "chave-privada"
    ],
    "missionSlug": "chaves-e-carteiras"
  },
  {
    "term": "Dificuldade",
    "slug": "dificuldade",
    "short": "O quão difícil é minerar um bloco. Se ajusta a cada 2016 blocos para manter ~10 minutos.",
    "long": "A dificuldade define quão raro precisa ser o hash de um bloco válido. A cada 2016 blocos (cerca de duas semanas), a rede compara o tempo que levou com o esperado: se os blocos saíram rápido demais (mais mineradores), a dificuldade sobe; se saíram devagar, desce. É esse ajuste automático que mantém o ritmo médio de um bloco a cada 10 minutos.",
    "aliases": [
      "difficulty",
      "ajuste de dificuldade"
    ],
    "related": [
      "mineracao",
      "prova-de-trabalho",
      "bloco",
      "hash"
    ],
    "missionSlug": "como-funciona"
  },
  {
    "term": "Endereço",
    "slug": "endereco",
    "short": "Onde você recebe bitcoin, como uma chave PIX. É público e pode ser compartilhado.",
    "long": "O endereço é o “destino” de um pagamento, como uma chave PIX ou um CEP. Ele vem da chave pública e pode ser mostrado sem risco: com ele, alguém só consegue te mandar bitcoin ou ver o saldo, nunca gastar. Os formatos mais comuns começam com 1 (legado), 3 (P2SH), bc1q (SegWit nativo) e bc1p (Taproot). Por privacidade, o ideal é usar um endereço novo a cada recebimento.",
    "aliases": [
      "address",
      "endereço de recebimento"
    ],
    "related": [
      "chave-publica",
      "bech32",
      "segwit",
      "taproot"
    ],
    "missionSlug": "enviar-e-receber"
  },
  {
    "term": "Entropia",
    "slug": "entropia",
    "short": "A aleatoriedade que dá origem a uma seed. Quanto mais imprevisível, mais segura.",
    "long": "Entropia é a “sorte” usada para criar uma carteira: um número aleatório que ninguém consegue prever. As 12 palavras representam 128 bits de entropia, um número de possibilidades tão grande que testar todas levaria trilhões de anos. No seu presente, a entropia veio de rolagens de um dado de 20 faces, anotadas como 32 dígitos hexadecimais e transformadas em palavras num computador sem internet.",
    "aliases": [
      "aleatoriedade",
      "randomness"
    ],
    "related": [
      "seed",
      "bip39",
      "chave-privada"
    ],
    "missionSlug": "chaves-e-carteiras"
  },
  {
    "term": "Escassez",
    "slug": "escassez",
    "short": "Nunca vão existir mais de 21 milhões de bitcoins. Ninguém pode imprimir mais.",
    "long": "O Bitcoin tem um limite fixo de emissão: pouco menos de 21 milhões de moedas, liberadas aos poucos para os mineradores e cada vez mais devagar, por causa dos halvings. As últimas frações devem ser criadas por volta de 2140. Diferente do dinheiro dos governos, que pode ser emitido à vontade, nenhuma pessoa ou empresa consegue mudar esse limite sozinha.",
    "aliases": [
      "21 milhões",
      "oferta limitada"
    ],
    "related": [
      "halving",
      "inflacao",
      "fiat",
      "mineracao"
    ],
    "missionSlug": "bitcoin"
  },
  {
    "term": "Exchange (corretora)",
    "slug": "exchange",
    "short": "Empresa que compra e vende bitcoin por reais. Útil para comprar; não para guardar.",
    "long": "Exchanges, ou corretoras, são empresas onde você troca reais por bitcoin (e vice-versa), normalmente pagando com PIX. No Brasil, elas seguem a Lei 14.478/2022 e as regras do Banco Central para empresas de criptoativos. Antes de escolher, veja se é autorizada (ou está em processo), se tem histórico, 2FA por aplicativo, taxas claras e se deixa sacar bitcoin para a sua carteira.",
    "aliases": [
      "corretora",
      "exchange"
    ],
    "related": [
      "kyc",
      "custodia",
      "spread",
      "p2p"
    ],
    "missionSlug": "comprar-e-vender"
  },
  {
    "term": "Fiat (dinheiro fiduciário)",
    "slug": "fiat",
    "short": "Dinheiro emitido por governos e baseado na confiança, sem lastro em ouro, como o real.",
    "long": "“Fiat” vem do latim “faça-se”: é o dinheiro que vale porque o governo decreta e as pessoas confiam. Desde 1971, quando os Estados Unidos acabaram com a conversão do dólar em ouro, praticamente todas as moedas do mundo são fiat. A vantagem é a flexibilidade; o risco é que, como pode ser emitido sem limite, tende a perder poder de compra com a inflação.",
    "aliases": [
      "moeda fiduciária",
      "dinheiro de governo"
    ],
    "related": [
      "inflacao",
      "ipca",
      "escassez"
    ],
    "missionSlug": "dinheiro"
  },
  {
    "term": "Fork",
    "slug": "fork",
    "short": "Uma bifurcação: mudança nas regras do software ou divisão da blockchain em duas versões.",
    "long": "Fork quer dizer “garfo” ou bifurcação. Um soft fork é uma mudança compatível com as regras antigas (como SegWit e Taproot). Um hard fork muda as regras de um jeito incompatível e, se parte da rede não concordar, cria uma moeda separada; foi assim que nasceram cópias do Bitcoin com outros nomes. Desconfie de quem oferece “moedas grátis” de um fork: costuma ser pretexto para pedir as suas palavras.",
    "aliases": [
      "bifurcação",
      "soft fork",
      "hard fork"
    ],
    "related": [
      "no",
      "segwit",
      "taproot",
      "airdrop"
    ],
    "missionSlug": "como-funciona"
  },
  {
    "term": "Genesis block (bloco gênese)",
    "slug": "genesis-block",
    "short": "O primeiro bloco do Bitcoin, minerado em 3 de janeiro de 2009, com um recado sobre bancos.",
    "long": "O bloco gênese é o bloco número 0, criado por Satoshi Nakamoto em 3 de janeiro de 2009. Dentro dele há uma manchete do jornal britânico The Times daquele dia: “Chancellor on brink of second bailout for banks” (“Ministro das Finanças à beira de um segundo resgate aos bancos”). Além de provar a data, o recado é visto como um comentário sobre o sistema financeiro da época.",
    "aliases": [
      "bloco 0",
      "bloco gênese"
    ],
    "related": [
      "blockchain",
      "satoshi-nakamoto",
      "bloco"
    ],
    "missionSlug": "bitcoin"
  },
  {
    "term": "Golpe da pirâmide",
    "slug": "golpe-da-piramide",
    "short": "Esquema que paga os antigos com o dinheiro dos novos, prometendo lucro alto e garantido.",
    "long": "Pirâmides financeiras (ou esquemas Ponzi) prometem rendimentos altos e fixos, como “10% ao mês”, com robôs, arbitragem ou mineração. Na verdade, pagam os primeiros com o dinheiro de quem entra depois, até que a entrada de gente diminui e tudo desaba. O Brasil teve casos famosos envolvendo bitcoin. Regra prática: lucro alto e garantido é o sinal mais claro de golpe.",
    "aliases": [
      "pirâmide financeira",
      "esquema Ponzi"
    ],
    "related": [
      "airdrop",
      "phishing",
      "alavancagem"
    ],
    "missionSlug": "golpes"
  },
  {
    "term": "Halving",
    "slug": "halving",
    "short": "A cada 210 mil blocos (~4 anos), a recompensa de novos bitcoins por bloco cai pela metade.",
    "long": "O halving é o corte programado pela metade das moedas novas criadas a cada bloco. Começou com 50 BTC por bloco em 2009 e caiu para 25 (2012), 12,5 (2016), 6,25 (2020) e 3,125 (abril de 2024, no bloco 840.000). O próximo está previsto para por volta de 2028, no bloco 1.050.000. É o que torna a emissão cada vez mais lenta até o limite de 21 milhões.",
    "aliases": [
      "halvening",
      "redução pela metade"
    ],
    "related": [
      "escassez",
      "mineracao",
      "bloco"
    ],
    "missionSlug": "como-funciona"
  },
  {
    "term": "Hash",
    "slug": "hash",
    "short": "Uma “impressão digital” de dados: qualquer mudança mínima gera um resultado completamente diferente.",
    "long": "Uma função de hash transforma qualquer coisa (uma palavra, um livro, um bloco) num código de tamanho fixo. O mesmo dado gera sempre o mesmo hash, mas mudar uma única vírgula gera outro totalmente diferente, e é impossível voltar do hash ao dado original. O Bitcoin usa hashes para ligar os blocos, para a mineração e para criar endereços.",
    "aliases": [
      "função de hash",
      "resumo criptográfico"
    ],
    "related": [
      "sha-256",
      "blockchain",
      "prova-de-trabalho"
    ],
    "missionSlug": "como-funciona"
  },
  {
    "term": "HODL",
    "slug": "hodl",
    "short": "Gíria para guardar bitcoin por muito tempo, sem vender a cada sobe e desce do preço.",
    "long": "HODL nasceu de um erro de digitação de “hold” (segurar) num fórum, em 2013, e virou piada interna da comunidade. Significa manter o bitcoin no longo prazo, sem se desesperar com as quedas. Não é promessa de lucro: é só uma atitude de paciência. Só faz sentido com dinheiro que você não vai precisar tão cedo.",
    "aliases": [
      "hold",
      "holder"
    ],
    "related": [
      "dca",
      "volatilidade"
    ],
    "missionSlug": "comprar-e-vender"
  },
  {
    "term": "Inflação",
    "slug": "inflacao",
    "short": "O aumento geral dos preços, que faz o mesmo dinheiro comprar cada vez menos.",
    "long": "Inflação é quando os preços sobem de modo geral, ao longo do tempo. Na prática, o seu dinheiro perde poder de compra: com inflação de 3% ao ano, em 10 anos o mesmo valor compra cerca de um quarto a menos. O Brasil conhece bem o assunto: teve inflação acima de 2.400% em 1993, antes do Plano Real. No Brasil, o índice oficial é o IPCA.",
    "aliases": [
      "alta de preços"
    ],
    "related": [
      "ipca",
      "fiat",
      "escassez"
    ],
    "missionSlug": "dinheiro"
  },
  {
    "term": "Invoice (fatura Lightning)",
    "slug": "invoice",
    "short": "Um pedido de pagamento na Lightning, geralmente em QR code, com valor e validade.",
    "long": "Na Lightning Network, para receber você gera uma invoice: um código (normalmente começando com “lnbc”) ou QR code com o valor e um prazo de validade. Quem vai pagar escaneia e confirma, e o pagamento chega em segundos. Diferente de um endereço bitcoin comum, cada invoice costuma servir para um pagamento só.",
    "aliases": [
      "fatura",
      "lnbc",
      "pedido de pagamento"
    ],
    "related": [
      "lightning",
      "canal"
    ],
    "missionSlug": "enviar-e-receber"
  },
  {
    "term": "IPCA",
    "slug": "ipca",
    "short": "O índice oficial de inflação do Brasil, calculado pelo IBGE todo mês.",
    "long": "O IPCA (Índice Nacional de Preços ao Consumidor Amplo) mede quanto subiram os preços de uma cesta de produtos e serviços que as famílias brasileiras consomem. É calculado pelo IBGE e usado pelo Banco Central como referência da meta de inflação, que hoje é de 3% ao ano. Para ver o efeito no seu dinheiro, use a Calculadora do Cidadão, do Banco Central.",
    "aliases": [
      "índice de inflação"
    ],
    "related": [
      "inflacao",
      "fiat"
    ],
    "missionSlug": "dinheiro"
  },
  {
    "term": "KYC",
    "slug": "kyc",
    "short": "“Conheça seu cliente”: a verificação de identidade que corretoras exigem (documento e selfie).",
    "long": "KYC vem do inglês “know your customer”. É a exigência legal para que corretoras e bancos identifiquem os clientes, com documento, selfie e às vezes comprovante de endereço. Ajuda a combater lavagem de dinheiro e é normal em empresas sérias. Mas cuidado: o KYC acontece dentro do app ou site oficial, nunca por mensagem de alguém que te procurou pedindo foto de documento.",
    "aliases": [
      "verificação de identidade",
      "conheça seu cliente"
    ],
    "related": [
      "exchange",
      "p2p"
    ],
    "missionSlug": "comprar-e-vender"
  },
  {
    "term": "Lightning Network",
    "slug": "lightning",
    "short": "Uma segunda camada do Bitcoin para pagamentos instantâneos e baratos, até de poucos sats.",
    "long": "A Lightning Network é uma rede construída por cima do Bitcoin, em funcionamento desde 2018. Em vez de registrar cada pagamento na blockchain, ela usa canais entre participantes, e os pagamentos acontecem em segundos com taxas mínimas. É ótima para valores pequenos do dia a dia; para guardar valores maiores no longo prazo, a camada principal (on-chain) continua sendo a referência.",
    "aliases": [
      "Lightning",
      "LN",
      "raio"
    ],
    "related": [
      "canal",
      "invoice",
      "taxa"
    ],
    "missionSlug": "enviar-e-receber"
  },
  {
    "term": "Mempool",
    "slug": "mempool",
    "short": "A “sala de espera” das transações que ainda não entraram em um bloco.",
    "long": "Mempool (de “memory pool”) é a fila de transações já enviadas e válidas, mas ainda não confirmadas. Os mineradores escolhem quais incluir no próximo bloco, geralmente as que pagam mais taxa por espaço (sat/vB). Quando a fila está cheia, as taxas sobem; quando está vazia, caem. O site mempool.space mostra essa fila em tempo real.",
    "aliases": [
      "fila de transações",
      "memory pool"
    ],
    "related": [
      "taxa",
      "sat-vb",
      "confirmacao",
      "rbf"
    ],
    "missionSlug": "enviar-e-receber"
  },
  {
    "term": "Mineração",
    "slug": "mineracao",
    "short": "O trabalho de computadores que organizam transações em blocos e protegem a rede.",
    "long": "Mineradores são computadores especializados que competem para criar o próximo bloco, testando trilhões de palpites por segundo até achar um hash válido (prova de trabalho). Quem acha primeiro ganha as moedas novas do bloco mais as taxas. A mineração gasta energia de verdade, e é justamente esse custo que torna caríssimo tentar fraudar o histórico.",
    "aliases": [
      "minerar",
      "mineradores",
      "mining"
    ],
    "related": [
      "prova-de-trabalho",
      "dificuldade",
      "halving",
      "bloco"
    ],
    "missionSlug": "como-funciona"
  },
  {
    "term": "Nó (full node)",
    "slug": "no",
    "short": "Um computador que baixa a blockchain e confere sozinho todas as regras do Bitcoin.",
    "long": "Um nó completo guarda uma cópia da blockchain e verifica cada transação e cada bloco segundo as regras do Bitcoin, sem confiar em ninguém. Se um minerador tentar burlar as regras, os nós rejeitam o bloco. Qualquer pessoa pode rodar um nó num computador comum, e milhares de pessoas no mundo fazem isso. É a forma máxima de “não confie, verifique”.",
    "aliases": [
      "node",
      "full node",
      "nó completo"
    ],
    "related": [
      "blockchain",
      "mineracao",
      "fork",
      "ataque-51"
    ],
    "missionSlug": "como-funciona"
  },
  {
    "term": "P2P (pessoa para pessoa)",
    "slug": "p2p",
    "short": "Negociar bitcoin direto com outra pessoa, sem uma corretora no meio.",
    "long": "P2P vem do inglês “peer-to-peer”, de igual para igual. O próprio Bitcoin é uma rede P2P: os computadores conversam diretamente, sem servidor central. Na compra e venda, P2P significa negociar direto com outra pessoa, às vezes por plataformas que seguram o bitcoin até o pagamento cair. Dá mais privacidade, mas tem mais risco de golpe; é coisa para quem já tem experiência.",
    "aliases": [
      "peer-to-peer",
      "ponto a ponto"
    ],
    "related": [
      "exchange",
      "kyc",
      "whitepaper"
    ],
    "missionSlug": "comprar-e-vender"
  },
  {
    "term": "Passphrase",
    "slug": "passphrase",
    "short": "Uma “13ª palavra” opcional, escolhida por você, que cria uma carteira totalmente diferente.",
    "long": "Alguns apps permitem adicionar uma passphrase (frase-senha) às 12 palavras. Com ela, as mesmas palavras abrem outra carteira, e sem ela quem achar o seu papel não encontra o dinheiro. Mas é uma faca de dois gumes: se você esquecer a passphrase, perde o acesso para sempre, mesmo tendo as palavras. É recurso avançado; não use antes de entender bem.",
    "aliases": [
      "frase-senha",
      "13ª palavra",
      "25ª palavra"
    ],
    "related": [
      "seed",
      "bip39"
    ],
    "missionSlug": "chaves-e-carteiras"
  },
  {
    "term": "Phishing",
    "slug": "phishing",
    "short": "Golpe com site, app ou mensagem falsos que imitam os verdadeiros para roubar seus dados.",
    "long": "Phishing (de “fishing”, pescar) é quando golpistas criam cópias de sites, apps, e-mails ou perfis de empresas para “pescar” senhas, códigos ou as 12 palavras. Muitas vezes aparecem como anúncio no topo da busca. Proteja-se digitando você mesmo o endereço do site, usando favoritos, baixando apps só da loja oficial e lembrando que nenhum serviço legítimo pede as suas palavras.",
    "aliases": [
      "site falso",
      "app falso"
    ],
    "related": [
      "airdrop",
      "sim-swap",
      "seed"
    ],
    "missionSlug": "golpes"
  },
  {
    "term": "Prova de trabalho",
    "slug": "prova-de-trabalho",
    "short": "O sistema em que mineradores gastam energia para criar blocos, provando que “pagaram” por eles.",
    "long": "Na prova de trabalho (proof of work), para criar um bloco é preciso encontrar um hash menor que um alvo, e o único jeito é tentar bilhões de vezes. Achar é difícil, mas conferir é instantâneo. Isso torna caro reescrever o passado: um fraudador teria de refazer todo o trabalho dos blocos seguintes, mais rápido que o resto do mundo somado.",
    "aliases": [
      "proof of work",
      "PoW"
    ],
    "related": [
      "mineracao",
      "hash",
      "dificuldade",
      "sha-256"
    ],
    "missionSlug": "como-funciona"
  },
  {
    "term": "RBF (Replace-by-Fee)",
    "slug": "rbf",
    "short": "Recurso que permite “turbinar” uma transação presa, reenviando-a com uma taxa maior.",
    "long": "Se você mandou bitcoin com uma taxa baixa e a transação ficou parada na mempool, o RBF (substituir pela taxa) permite enviar uma nova versão da mesma transação pagando mais, para que os mineradores a priorizem. Muitas carteiras mostram isso como “aumentar taxa” ou “acelerar”. Só funciona enquanto a transação ainda não foi confirmada.",
    "aliases": [
      "replace-by-fee",
      "aumentar taxa",
      "acelerar transação"
    ],
    "related": [
      "taxa",
      "mempool",
      "confirmacao"
    ],
    "missionSlug": "enviar-e-receber"
  },
  {
    "term": "sat/vB",
    "slug": "sat-vb",
    "short": "Satoshis por byte virtual: a unidade de preço da taxa, como “reais por quilo” na feira.",
    "long": "A taxa de uma transação não depende do valor enviado, e sim do espaço que ela ocupa no bloco, medido em bytes virtuais (vB). Por isso a taxa é cotada em sat/vB, como o preço por quilo na feira. Uma transação simples ocupa uns 140 vB: a 5 sat/vB, a taxa total fica em cerca de 700 sats. O preço por vB sobe e desce conforme a fila da mempool.",
    "aliases": [
      "sats por vbyte",
      "sat/vbyte"
    ],
    "related": [
      "taxa",
      "mempool",
      "utxo"
    ],
    "missionSlug": "enviar-e-receber"
  },
  {
    "term": "Satoshi (sat)",
    "slug": "satoshi",
    "short": "A menor unidade do bitcoin: 1 BTC = 100 milhões de sats.",
    "long": "Assim como o real tem centavos, o bitcoin tem satoshis, só que bem mais divididos: um bitcoin tem 100.000.000 de sats. O nome homenageia o criador, Satoshi Nakamoto. Ninguém precisa comprar um bitcoin inteiro: dá para ter, mandar e receber poucos sats, e é muito comum falar de valores pequenos em sats em vez de frações de BTC.",
    "aliases": [
      "sats",
      "sat"
    ],
    "related": [
      "bitcoin",
      "satoshi-nakamoto",
      "sat-vb"
    ],
    "missionSlug": "bitcoin"
  },
  {
    "term": "Satoshi Nakamoto",
    "slug": "satoshi-nakamoto",
    "short": "O pseudônimo de quem criou o Bitcoin. Até hoje ninguém sabe quem é.",
    "long": "Satoshi Nakamoto publicou o whitepaper do Bitcoin em 31 de outubro de 2008 e lançou a rede em janeiro de 2009. Trabalhou com outros voluntários nos primeiros anos e, por volta de 2010 e 2011, parou de se manifestar publicamente. Até hoje não se sabe se é uma pessoa ou um grupo. O sumiço acabou sendo bom para o Bitcoin: não existe um “dono” ou chefe a quem obedecer.",
    "aliases": [
      "Satoshi",
      "criador do Bitcoin"
    ],
    "related": [
      "whitepaper",
      "genesis-block",
      "bitcoin"
    ],
    "missionSlug": "bitcoin"
  },
  {
    "term": "Seed (12 palavras)",
    "slug": "seed",
    "short": "As 12 palavras que dão acesso total aos seus bitcoins. Nunca mostre para ninguém.",
    "long": "A seed (semente), ou frase de recuperação, é o backup completo da sua carteira: a partir dessas 12 (ou 24) palavras, qualquer app compatível recria todas as chaves e encontra todo o saldo. Quem tem as palavras tem o dinheiro. Por isso elas nunca são fotografadas, digitadas em sites, mandadas por mensagem ou ditas em ligação. Este site nunca vai pedir, e quem pedir é golpista.",
    "aliases": [
      "frase de recuperação",
      "mnemônico",
      "seed phrase",
      "12 palavras",
      "frase semente"
    ],
    "related": [
      "bip39",
      "chave-privada",
      "autocustodia",
      "passphrase"
    ],
    "missionSlug": "chaves-e-carteiras"
  },
  {
    "term": "SegWit",
    "slug": "segwit",
    "short": "Atualização de 2017 que deixou as transações mais leves e criou os endereços bc1q.",
    "long": "SegWit (Segregated Witness, “testemunha segregada”) foi uma atualização do Bitcoin ativada em 2017. Ela separou as assinaturas do resto da transação, o que deixou as transações mais leves (e mais baratas), corrigiu um problema técnico antigo e abriu caminho para a Lightning Network. Os endereços bc1q... são do tipo SegWit nativo.",
    "aliases": [
      "Segregated Witness",
      "native segwit"
    ],
    "related": [
      "bech32",
      "endereco",
      "taproot",
      "fork"
    ],
    "missionSlug": "enviar-e-receber"
  },
  {
    "term": "SHA-256",
    "slug": "sha-256",
    "short": "A função de hash usada pelo Bitcoin na mineração e em várias outras partes do sistema.",
    "long": "SHA-256 é uma função de hash criada nos Estados Unidos e usada no mundo todo, inclusive em bancos e na internet. Ela transforma qualquer dado num código de 256 bits (64 caracteres hexadecimais). No Bitcoin, é a base da prova de trabalho: os mineradores calculam SHA-256 trilhões de vezes por segundo procurando um resultado que comece com muitos zeros.",
    "aliases": [
      "SHA256"
    ],
    "related": [
      "hash",
      "prova-de-trabalho",
      "mineracao"
    ],
    "missionSlug": "como-funciona"
  },
  {
    "term": "SIM swap (troca de chip)",
    "slug": "sim-swap",
    "short": "Golpe em que o criminoso transfere o seu número para um chip dele e recebe seus SMS.",
    "long": "No SIM swap, o golpista engana a operadora (ou conta com alguém de dentro) para transferir o seu número de celular para um chip que está com ele. A partir daí, ele recebe os códigos de verificação por SMS e pode invadir contas de e-mail, banco e corretora. Proteja-se usando um aplicativo autenticador em vez de SMS e colocando PIN no chip.",
    "aliases": [
      "troca de chip",
      "clonagem de chip"
    ],
    "related": [
      "phishing",
      "exchange"
    ],
    "missionSlug": "golpes"
  },
  {
    "term": "Spread",
    "slug": "spread",
    "short": "A diferença entre o preço de compra e o de venda: um custo que nem sempre aparece como “taxa”.",
    "long": "Spread é a diferença entre o preço pelo qual uma empresa te vende bitcoin e o preço pelo qual ela compra de você. É como na casa de câmbio: o anúncio diz “sem taxa”, mas o dólar sai mais caro. Antes de comprar, compare o preço do app com o preço de mercado; um spread de alguns por cento já é um custo considerável.",
    "aliases": [
      "ágio"
    ],
    "related": [
      "exchange",
      "taxa"
    ],
    "missionSlug": "comprar-e-vender"
  },
  {
    "term": "Taproot",
    "slug": "taproot",
    "short": "Atualização de 2021 que trouxe mais privacidade e flexibilidade; criou os endereços bc1p.",
    "long": "Taproot é uma atualização do Bitcoin ativada em novembro de 2021. Ela introduziu um novo tipo de assinatura (Schnorr) e permitiu que transações mais complexas, como as de carteiras com várias chaves, pareçam transações comuns, o que melhora a privacidade e economiza espaço. Os endereços Taproot começam com bc1p e usam o formato bech32m.",
    "aliases": [
      "bc1p",
      "Schnorr"
    ],
    "related": [
      "segwit",
      "bech32",
      "endereco",
      "fork"
    ],
    "missionSlug": "enviar-e-receber"
  },
  {
    "term": "Taxa (de rede)",
    "slug": "taxa",
    "short": "O valor pago aos mineradores para incluir sua transação num bloco. Depende do tamanho, não do valor.",
    "long": "Toda transação on-chain paga uma taxa aos mineradores. Ela é calculada pelo espaço que a transação ocupa (em vB) vezes o preço por espaço (em sat/vB), que varia com a procura: quando a mempool está cheia, as taxas sobem. Mandar R$ 10 ou R$ 10 mil pode custar a mesma taxa. Na Lightning, as taxas costumam ser bem menores.",
    "aliases": [
      "fee",
      "taxa de mineração"
    ],
    "related": [
      "sat-vb",
      "mempool",
      "rbf",
      "spread"
    ],
    "missionSlug": "enviar-e-receber"
  },
  {
    "term": "Transação",
    "slug": "transacao",
    "short": "Uma transferência de bitcoin, assinada pela chave privada e registrada para sempre na blockchain.",
    "long": "Uma transação diz: “estas moedas (UTXOs) vão para estes endereços”, com a assinatura de quem pode gastá-las. Ela é transmitida para a rede, espera na mempool e é confirmada quando entra num bloco. Depois de confirmada, é irreversível: não existe estorno nem gerente para desfazer. Por isso vale conferir o endereço antes de enviar.",
    "aliases": [
      "tx",
      "transferência"
    ],
    "related": [
      "utxo",
      "confirmacao",
      "mempool",
      "taxa"
    ],
    "missionSlug": "enviar-e-receber"
  },
  {
    "term": "UTXO",
    "slug": "utxo",
    "short": "Cada “nota” de bitcoin que você tem para gastar, como cédulas diferentes na carteira.",
    "long": "UTXO (unspent transaction output, saída de transação não gasta) é cada pedaço de bitcoin que você recebeu e ainda não gastou. É como ter várias cédulas: para pagar, a carteira junta algumas e devolve o troco para você num novo UTXO. Ter muitos UTXOs pequenos deixa as transações maiores, e por isso mais caras, na hora de gastar.",
    "aliases": [
      "moedas",
      "saídas não gastas"
    ],
    "related": [
      "transacao",
      "taxa",
      "sat-vb"
    ],
    "missionSlug": "enviar-e-receber"
  },
  {
    "term": "Verificação em duas etapas (2FA)",
    "slug": "verificacao-em-duas-etapas",
    "short": "Uma segunda prova além da senha, como um código de 6 dígitos de um app autenticador.",
    "long": "A verificação em duas etapas pede, além da senha, um código temporário. Prefira os aplicativos autenticadores, que geram o código no próprio celular, ao SMS, que pode ser roubado com a troca de chip. O código é só para você digitar no app ou site oficial que você mesmo abriu: se alguém ligar ou mandar mensagem pedindo o código, é golpe.",
    "aliases": [
      "2FA",
      "autenticação em dois fatores",
      "app autenticador"
    ],
    "related": [
      "sim-swap",
      "exchange",
      "phishing"
    ],
    "missionSlug": "golpes"
  },
  {
    "term": "Volatilidade",
    "slug": "volatilidade",
    "short": "O quanto o preço sobe e desce. O do bitcoin varia muito, inclusive quedas de mais de 70%.",
    "long": "Volatilidade mede o tamanho das variações de preço. O bitcoin é muito volátil: na sua história, já caiu mais de 70% várias vezes e depois se recuperou, mas o passado não garante o futuro. Por isso, só faz sentido usar dinheiro que pode ficar parado por anos, sem dívida e sem alavancagem. Ninguém sabe prever o preço.",
    "aliases": [
      "oscilação",
      "sobe e desce"
    ],
    "related": [
      "dca",
      "hodl",
      "alavancagem"
    ],
    "missionSlug": "comprar-e-vender"
  },
  {
    "term": "Whitepaper",
    "slug": "whitepaper",
    "short": "O documento de 9 páginas, de 2008, em que Satoshi Nakamoto descreveu o Bitcoin.",
    "long": "Em 31 de outubro de 2008, Satoshi Nakamoto publicou “Bitcoin: A Peer-to-Peer Electronic Cash System” (“Bitcoin: um sistema de dinheiro eletrônico ponto a ponto”). Em 9 páginas, o texto explica como pessoas podem trocar dinheiro pela internet sem depender de bancos, resolvendo o problema do gasto duplo com prova de trabalho. Há tradução para o português no site bitcoin.org.",
    "aliases": [
      "white paper",
      "artigo do Bitcoin"
    ],
    "related": [
      "satoshi-nakamoto",
      "prova-de-trabalho",
      "p2p"
    ],
    "missionSlug": "bitcoin"
  }
];

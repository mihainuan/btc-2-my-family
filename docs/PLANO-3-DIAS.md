# Plano mestre: de terça (22/12) até a noite de Natal (24/12/2026)

> Prazo curto, dinheiro de verdade e família envolvida: não dá para improvisar.
> Este é o roteiro geral. Os detalhes estão em:
> [CERIMONIA.md](CERIMONIA.md) (como criar as carteiras, inclusive as dos sobrinhos) e
> [LEIA-ME.md](../LEIA-ME.md) (como ver, editar e publicar o site).
>
> **N** = número total de carteiras. **No seu caso, N = 11**: 7 adultos + 4 sobrinhos (7, 9, 12 e 17 anos).
> Os de 7, 9 e 12 anos usam a versão kids (`/kids/`) e o cartão kids. O de 17 anos usa o site adulto e o
> cartão adulto; quem guarda o envelope dele até os 18 é combinado com os pais.
> Todas as contas abaixo valem para qualquer N, e os materiais de `cerimonia/imprimir/` se ajustam
> sozinhos no quadro "Quantas carteiras?".

## Antes de tudo: o que você precisa ouvir

1. **12 palavras = 128 bits de entropia, não 256.** O número de 256 bits corresponde a 24 palavras.
   128 bits é o nível de segurança da própria criptografia do Bitcoin, então 12 palavras bastam.
   Você só estava chamando a coisa pelo nome errado.
2. **Mousepad é superfície ruim.** O dado quase não rola e tende a cair sempre do mesmo jeito. Use um copo de
   dados e uma caixa ou bandeja forrada com feltro. Jogue com vontade e rejogue o dado que parar inclinado.
3. **"Não confiar em nada" não existe.** Você confia no notebook, no sistema do pendrive, no código do Ian
   Coleman, nos seus olhos e na sua letra. A segurança real vem de **confiar no mínimo possível e verificar
   tudo**: assinatura e hash do arquivo, um segundo programa independente e o teste de restauração.
4. **O maior risco é você.** Um erro de cópia de uma palavra, ou alguém vendo as suas anotações, derruba
   todo o esforço. Durante a cerimônia você vai ser um "pote de mel": todas as carteiras numa mesa só. Quarto
   fechado, sem celular, sem câmera, e as folhas de rolagem destruídas depois de tudo conferido.
5. **Enquanto a pessoa não mover os sats, a carteira é meio sua.** Você viu as palavras. Por isso existe a
   missão **Independência** no site: cada um cria a própria carteira e transfere tudo para ela, com você do
   lado, pessoalmente. Para os sobrinhos menores de idade, o envelope fica com os pais e a Independência
   é quando crescerem (por exemplo, aos 18), junto com eles.
6. **O preço vai oscilar, e muito.** Se cair 30% em janeiro, alguém vai achar que é golpe. Fale isso na
   entrega: o horizonte é de anos, não de dias.
7. **Corretora pode travar o saque.** É comum segurar saques de cripto por 24 a 72 horas depois de um
   depósito via PIX, ou exigir carência para cadastrar um endereço novo. Leia as regras da sua corretora e
   **compre hoje**.
8. **As carteiras podem ser financiadas depois da entrega.** O endereço `bc1q...` de cada cartão não muda.
   Se algo atrasar, entregue os cartões no dia 24 e mande os sats no dia 25. Não entre em pânico.

## Quanto dar para cada um? (você decide; aqui estão as contas)

Quando o familiar for mover os sats (na missão Independência), vai pagar uma taxa de rede para uma
transação simples de cerca de **110 vB** (1 entrada e 1 saída, SegWit nativo). Essa taxa não depende do
valor enviado. Por isso, presentes pequenos demais são "comidos" pela taxa:

| Presente (sats) | 5 sat/vB (calmo) | 20 sat/vB (normal) | 50 sat/vB (cheio) | 100 sat/vB (pico) |
| --------------: | ---------------: | -----------------: | ----------------: | ----------------: |
|          25.000 |       548 (2,2%) |       2.190 (8,8%) |     5.475 (21,9%) |    10.950 (43,8%) |
|          50.000 |       548 (1,1%) |       2.190 (4,4%) |     5.475 (10,9%) |    10.950 (21,9%) |
|         100.000 |       548 (0,5%) |       2.190 (2,2%) |      5.475 (5,5%) |    10.950 (10,9%) |
|         250.000 |       548 (0,2%) |       2.190 (0,9%) |      5.475 (2,2%) |     10.950 (4,4%) |
|         500.000 |       548 (0,1%) |       2.190 (0,4%) |      5.475 (1,1%) |     10.950 (2,2%) |

- **Recomendação: no mínimo 100 mil sats por pessoa.** Abaixo de 50 mil, a primeira transação pode levar
  10% a 20% do presente num dia de rede cheia.
- A conversão para reais depende do preço do dia: use a calculadora de sats em `site/ferramentas.html`.
- **Custo do lote** (1 transação, 1 entrada e N + 1 saídas: N presentes + o troco). Tamanho em vB:
  **10,5 + 68 + 31 × (N + 1)**, arredondado para cima; taxa = tamanho × sat/vB. Mandar N saques
  separados direto da corretora costuma sair muito mais caro, porque cada saque paga a taxa fixa dela.

| N (carteiras) | Saídas (N + troco) | Tamanho | Taxa a 5 sat/vB | Taxa a 20 sat/vB |
| ------------: | -----------------: | ------: | --------------: | ---------------: |
|             7 |                  8 |  327 vB |      1.635 sats |       6.540 sats |
|             9 |                 10 |  389 vB |      1.945 sats |       7.780 sats |
|            11 |                 12 |  451 vB |      2.255 sats |       9.020 sats |
|            13 |                 14 |  513 vB |      2.565 sats |      10.260 sats |

- **Total necessário** = N × presente + taxa de saque da corretora (se os sats estiverem lá) + taxa do
  lote + uma folga de ~5% sobre os presentes. Exemplo: 11 carteiras de 100 mil sats = 1.100.000 +
  9.020 (lote a 20 sat/vB) + 55.000 (5%) ≈ **1.164.020 sats**, mais a taxa de saque. Você já tem sats
  separados: confira se cobrem esse total para o seu N.

## Terça, 22/12: compras, site no ar e preparação

- [ ] **Falar com os pais dos 4 sobrinhos**, hoje:
      o envelope lacrado fica guardado com eles, a criança recebe o cartão kids, e a Independência é
      quando ela crescer (CERIMONIA.md, "Carteiras para crianças e adolescentes").
- [ ] **Conferir os sats**: os que você já separou cobrem o total acima para N = 11? Se estiverem numa
      corretora, leia hoje as regras de saque (carência pós-PIX e cadastro de endereço). Se faltar BTC,
      compre agora: é o item que mais pode atrasar.
- [ ] **Domínio**: Cloudflare Registrar (~US$ 32 no 1º ano e ~US$ 50/ano na renovação) ou Porkbun.
      Alternativa mais barata e local: `.com.br` no Registro.br (~R$ 40/ano).
- [ ] **Site no ar** (uns 15 minutos, sem servidor e sem instalar nada): arraste a pasta `site` no
      Netlify Drop, crie a conta grátis e ligue o domínio. Passo a passo no [LEIA-ME.md](../LEIA-ME.md).
- [ ] Num PC online: baixar o Ian Coleman **v0.5.6** (`bip39-standalone.html` + `signature.txt.asc`),
      verificar assinatura e hash ([CERIMONIA.md](CERIMONIA.md)) e copiar para um pendrive, junto com
      `cerimonia/verificar_carteira.py`.
- [ ] Imprimir `cerimonia/imprimir/` com o N certo no quadro "Quantas carteiras?" (ou `?n=11` no
      endereço): folhas de rolagem (N páginas), cartões-cofre (N + 1 de reserva, 2 por folha, frente e
      verso: 5 folhas para 9 carteiras, 6 para 11, 7 para 13), checklist e folha de financiamento
      (2 páginas a partir de 8 carteiras).
- [ ] Material: d20 (faça o teste de flutuação em água com sal), copo de dados, caixa ou bandeja com feltro,
      caneta preta de ponta fina, N envelopes (+2 de sobra), N saquinhos plásticos e fita para lacrar.
- [ ] Instalar o Sparrow Wallet no seu PC do dia a dia (baixado e verificado no site oficial). Ele vai
      receber o saque da corretora e montar a transação em lote.
- [ ] **À noite: a cerimônia**, sem pressa: 25–35 minutos por carteira (7 ≈ 3–4 h; 9 ≈ 4–5 h;
      11 ≈ 4½–6½ h; 13 ≈ 5½–7½ h). **Com mais de 8 carteiras, faça em duas sessões** (terça à noite e
      quarta de manhã), com cartões e folhas de rolagem trancados entre elas. Cansaço gera erro de cópia.
  - Siga [CERIMONIA.md](CERIMONIA.md) à risca: notebook sempre offline, uma carteira de cada vez.
  - Para cada carteira: dados → hex (exatamente 32 caracteres) → Ian Coleman → 12 palavras no
    cartão-cofre → conferência com o `verificar_carteira.py` → **teste de restauração a partir do cartão**
    → primeiro endereço `bc1q...` na folha de financiamento.
  - Na folha de financiamento, circular **A** (adulto) ou **C** (criança) ao lado de cada nome.
  - Só depois que **todas** passarem em todas as conferências (das duas sessões): destruir as folhas de
    rolagem (queimar ou picar bem miúdo). **A folha de rolagem É a carteira.**
  - Lacrar todos os envelopes. Nos das crianças: "Entregar aos pais de ___".

## Quarta, 23/12: financiamento e cartões de boas-vindas

- [ ] Fazer **um único saque** da corretora para um endereço da sua carteira Sparrow. Esperar pelo menos
      1 confirmação.
- [ ] No Sparrow, montar **uma transação com N saídas** (os N endereços da folha de financiamento), com
      RBF ligado e taxa sugerida pelo mempool.space. Conferir cada endereço **duas vezes**: os 6 primeiros e
      os 6 últimos caracteres. Para erros de digitação, o checksum do bech32 ajuda; contra um endereço
      trocado por malware, ele não protege.
- [ ] Esperar a confirmação e conferir todos os endereços no mempool.space.
- [ ] Abrir `site/imprimir/cartao-boas-vindas.html` no Chrome, escrever os nomes dos adultos e imprimir (A4, 100%).
- [ ] **Imprimir os cartões kids** (`site/imprimir/cartao-kids.html`, com o QR para btc2myfamily.io/kids/)
      para os sobrinhos e escrever à mão os bilhetes para os pais (modelo no CERIMONIA.md).
      Antes, confira se o endereço do site no cartão é o certo ([LEIA-ME.md](../LEIA-ME.md)).
- [ ] Ler o QR code impresso com um celular e ver se abre o site.
- [ ] Montar os kits. Adulto: envelope lacrado + cartão de boas-vindas. Criança: envelope lacrado + bilhete
      (para os pais) e cartão kids (para a criança). Confira as marcas A/C da folha de financiamento.

## Quinta, 24/12: a entrega

- [ ] De manhã: site no ar (HTTPS ok, inclusive `/kids/`) e saldo de todos os endereços visível no mempool.space.
- [ ] À noite, adultos: roteiro de 5 minutos de [CERIMONIA.md](CERIMONIA.md): o que é o presente, as 3 regras
      de ouro, guardar o envelope lacrado, começar pela missão 1 no site.
- [ ] Sobrinhos: roteiro de 3 minutos por idade (CERIMONIA.md), com os pais do lado. O envelope vai para
      **os pais**; a criança fica com o cartão kids e as 3 regras de ouro das crianças.
- [ ] Avise: o progresso no site fica salvo **no celular de cada um**. Trocou de aparelho, recomeça.

## Depois do Natal

- [ ] Agendar com cada adulto, **pessoalmente**, a missão Independência: carteira nova criada por ele, com
      palavras que só ele conhece, e transferência de tudo. Sobrinhos: quando crescerem, junto com os pais.
- [ ] Você **não guarda cópia** das palavras. Se algum familiar idoso pedir que você guarde um backup,
      que seja uma decisão explícita e combinada.
- [ ] Continuar a conversa: pergunte em que missão cada um está. O objetivo é educação, não especulação.

## Plano B

| Problema                         | O que fazer                                                                     |
| -------------------------------- | ------------------------------------------------------------------------------- |
| Corretora travou o saque         | Entregue os cartões assim mesmo e financie quando liberar. O endereço não muda. |
| Site fora do ar no dia 24        | As carteiras não dependem do site. Entregue e resolva o site depois.            |
| Palavra errada no cartão         | O teste de restauração pega. Refaça o cartão (há um cartão de reserva).         |
| Notebook da cerimônia quebrou    | Use outro computador com o pendrive inicializável, também offline.              |
| Faltou tempo para todas          | Faça menos carteiras bem feitas e o resto depois. Pressa é o que gera erro.     |

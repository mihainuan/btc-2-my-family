# Cerimônia das carteiras da família: o guia completo

> Dinheiro de verdade, família de verdade. Este guia é direto de propósito: você pediu para ouvir a
> verdade, inclusive quando ela é uma bronca. Leia inteiro **antes** de começar, de preferência hoje
> (21/12), e imprima os materiais de [`cerimonia/imprimir/`](../cerimonia/imprimir/index.html).

**Resumo em uma frase:** num notebook velho que nunca mais verá a internet, você transforma ~40
rolagens de um d20 em 32 dígitos hex, gera as 12 palavras no Ian Coleman (v0.5.6, assinatura
verificada), confere tudo num **segundo programa independente** (`cerimonia/verificar_carteira.py`),
faz o **teste de restauração** lendo o cartão já escrito, e só então passa para a próxima carteira.

**Quantas carteiras?** Neste guia, **N** é o total de carteiras (adultos + sobrinhos). O exemplo original
era 7; com os sobrinhos, pode ser 9, 11, 13... Os materiais de impressão se ajustam sozinhos: abra
[`cerimonia/imprimir/index.html`](../cerimonia/imprimir/index.html), escolha o número no quadro
**"Quantas carteiras?"** (ou abra cada arquivo com `?n=11` no fim do endereço) e imprima. Carteiras de
crianças e adolescentes têm cuidados próprios na entrega: veja
[Carteiras para crianças e adolescentes](#carteiras-para-crianças-e-adolescentes) **antes** da cerimônia.

## Sumário

1. [A conversa franca: o que você está acertando e errando](#1-a-conversa-franca)
2. [Modelo de ameaças](#2-modelo-de-ameaças)
3. [Materiais e preparação](#3-materiais-e-preparação-2122)
4. [Abrindo a sessão no notebook offline](#4-abrindo-a-sessão-no-notebook-offline)
5. [A cerimônia, carteira por carteira](#5-a-cerimônia-carteira-por-carteira)
6. [Depois da última carteira](#6-depois-da-última-carteira)
7. [Financiamento (22–23/12)](#7-financiamento-2223)
8. [Entrega (24/12)](#8-entrega-2412), inclusive [carteiras para crianças e adolescentes](#carteiras-para-crianças-e-adolescentes)
9. [Depois do Natal](#9-depois-do-natal)
10. [Linha do tempo 21–24/12](#10-linha-do-tempo-2124)
11. [E se...?](#11-e-se)
12. [Por que confiar neste verificador?](#12-por-que-confiar-neste-verificador)
13. [Referências](#13-referências)

---

## 1. A conversa franca

### O que você está acertando

- **Gerar offline, com dado.** Entropia física, num computador sem rede, é o padrão-ouro para quem
  não quer confiar no gerador aleatório de ninguém. Ótima escolha.
- **d20 com amostragem por rejeição.** A tabela (1–9 → 1–9, 10 → 0, 11–16 → A–F, 17–20 → role de
  novo) faz cada rolagem aceita valer **exatamente 4 bits** sem viés, se o dado for honesto. É
  matematicamente correto e muito mais rápido que um d6 (que dá ~2,58 bits por rolagem).
- **Ferramenta auditável e consagrada.** O `bip39-standalone.html` do Ian Coleman é usado há anos
  por muita gente e tem release assinada. Isso conta.
- **Querer educar a família, não só dar dinheiro.** É isso que faz o presente durar.

### O que você está errando (e como corrigir)

**1. "256 bits com 12 palavras" não existe.** 12 palavras = **128 bits** de entropia + 4 bits de
checksum (132 bits = 12 × 11). 24 palavras = 256 bits + 8 de checksum. Talvez a confusão venha de
as chaves privadas do Bitcoin serem números de 256 bits, ou da semente BIP39 ter 512 bits — mas a
**segurança** da curva secp256k1 é de ~128 bits (o melhor ataque conhecido custa ~2¹²⁸ operações).
Ou seja: 128 bits de entropia já estão no mesmo nível da criptografia do próprio Bitcoin. 2¹²⁸ ≈
3,4 × 10³⁸ possibilidades; nem todos os computadores do planeta juntos, por bilhões de anos,
chegariam perto. **Fique com 12 palavras**: são o dobro mais fáceis de copiar, conferir e guardar
para avós e adolescentes. Só não chame de 256 bits.

**2. Mousepad é uma superfície ruim para rolar dado.** Ele é macio e "segura" o dado: o d20 mal
gira, escorrega e tende a parar perto da face em que saiu da sua mão. Isso é entropia previsível.
Use **copo de dados** (ou um copo qualquer), chacoalhe de verdade e jogue numa **caixa ou bandeja
com bordas, forrada com feltro ou pano**. O dado precisa quicar e rolar. Dado que parar inclinado,
apoiado na borda ou que cair fora da bandeja: **role de novo** (não anote).

**3. "Não confiar em nada" é impossível.** Você vai confiar no notebook, no sistema do pendrive, no
navegador, no código do Ian Coleman, no Python, nos seus olhos e na sua letra. Segurança de verdade
é **confiar no mínimo possível e verificar tudo o que der**:

- a **assinatura PGP e o SHA-256** do arquivo do Ian Coleman;
- um **segundo programa, independente** (o `verificar_carteira.py`), chegando às mesmas palavras e
  aos mesmos endereços a partir dos mesmos dados;
- o **teste de restauração**: digitar as palavras **lendo o cartão já escrito** e obter o mesmo
  endereço. É ele que prova que o cartão funciona.

**4. O elo mais fraco é humano — e é você.** Os riscos reais, em ordem:

- **erro de cópia** (uma letra errada no cartão = presente perdido; é por isso que o teste de
  restauração existe);
- **você como ponto único de falha**: durante a cerimônia, e até a entrega, todas as carteiras estão
  na mesma mesa, na mesma cabeça e na mesma casa. Você é um "pote de mel". Quem vir suas folhas de
  rolagem, fotografar a tela ou pegar os envelopes leva tudo. Sala fechada, sem celular, e folhas
  destruídas no fim;
- **custódia parcial**: você viu as 12 palavras de todo mundo. Enquanto cada pessoa não mover os
  sats para uma carteira que só ela conhece (missão **Independência**), a carteira é "meio sua".
  Isso não é desonra; é física. Combine a independência para janeiro.

**5. Você não precisa ser herói.** Se algo der errado no meio (cansaço, divergência, dúvida),
descarte aquela carteira e comece outra com rolagens novas. Custa 30 minutos. Improvisar custa o
presente.

---

## 2. Modelo de ameaças

| Ameaça                                                                               | Mitigação                                                                                                                                      | Risco que sobra                                                                                               |
| ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Entropia previsível (dado viciado, rolagem "preguiçosa", escolher números de cabeça) | Teste do d20 na água com sal; copo + bandeja com feltro; jogadas vigorosas; rejeição de 17–20; 32 rolagens aceitas                             | Baixo. Um viés leve custa poucos bits dos 128 (ex.: uma face 2× mais provável custa ~1 bit no total)          |
| HTML do Ian Coleman adulterado (site falso, download trocado)                        | Baixar a release v0.5.6 do GitHub, conferir a chave, `gpg --verify` e `sha256sum`                                                              | Quase nulo, se a assinatura for válida, o hash bater **e** o verificador independente concordar               |
| Bug numa das implementações                                                          | Duas implementações independentes + vetores oficiais de teste + teste de restauração                                                           | Muito baixo: precisariam errar exatamente igual                                                               |
| Malware no notebook ou no pendrive                                                   | Notebook sem rede para sempre (Wi-Fi desligado/removido), Tails verificado, nada é salvo                                                       | Sem rede, um malware não tem como mandar as palavras para fora. Por isso o notebook **nunca mais** se conecta |
| Vazamento ótico (câmera, celular, alguém olhando, reflexo na janela)                 | Sala fechada, cortinas, nenhum celular/relógio/assistente/TV smart, ninguém entra                                                              | Baixo                                                                                                         |
| Erro de cópia (palavra, ordem, endereço)                                             | Letra de forma, um caractere por quadrado, 4 primeiras letras, conferir duas vezes, restauração lendo o cartão, modo `palavras` do verificador | Baixo, **se** o teste de restauração for feito de verdade                                                     |
| Folhas de rolagem vazarem depois                                                     | Destruir (queimar/picar miúdo) após todos os testes                                                                                            | Baixo                                                                                                         |
| Você como "pote de mel" (coerção, roubo dos envelopes, alguém mexer nas suas coisas) | Ninguém sabe da cerimônia; envelopes lacrados e guardados até o dia 24; valores proporcionais                                                  | Médio até a entrega; depois, até a missão Independência                                                       |
| Custódia parcial (você viu as palavras)                                              | Missão Independência pessoalmente; você **não** guarda cópias                                                                                  | Existe até cada pessoa mover os sats                                                                          |
| Familiar perde o cartão, incêndio, enchente                                          | Conversa na entrega, local seguro e seco; Independência (a pessoa faz o próprio backup)                                                        | Médio                                                                                                         |
| Golpe de "suporte", phishing, app falso                                              | As 3 regras de ouro; missão sobre golpes no site; você disponível para dúvidas                                                                 | **O maior risco de longo prazo**                                                                              |
| Erro no financiamento (endereço errado/trocado)                                      | Endereços copiados do cartão, conferidos 2×; checksum bech32; uma transação em lote conferida com calma                                        | Baixo                                                                                                         |
| Impressora guardar o que foi impresso                                                | Só formulários **em branco** são impressos; nada preenchido passa por impressora, scanner ou câmera                                            | Nulo                                                                                                          |

---

## 3. Materiais e preparação (21–22/12)

### 3.1 O notebook offline

- **Desligue o Wi-Fi e o Bluetooth no BIOS/UEFI** (procure "Wireless", "WLAN", "Bluetooth").
  Se der para **remover a placa Wi-Fi** (muitos notebooks velhos têm uma plaquinha mini-PCIe com
  dois fiozinhos de antena, presa por um parafuso), melhor ainda: é a única garantia física.
- **Nada de cabo de rede.** Se houver porta Ethernet, cubra com fita.
- **Daqui para frente, esse notebook nunca mais se conecta à internet.** Guarde-o como "a máquina
  offline" da família. Bateria carregada **e** fonte ligada (veja "faltou luz" no [E se...?](#11-e-se)).
- Ele não precisa de HD funcionando: tudo roda a partir do pendrive, na memória.

### 3.2 O sistema: Tails no pendrive

O Tails é um sistema que roda do pendrive, **não grava nada no disco** e **apaga a memória ao
desligar**. É ideal aqui. (Outro Linux "live" com Firefox e Python 3 também serve; adapte os nomes.)

1. No computador do dia a dia, baixe o Tails **apenas** do site oficial `tails.net` e siga a
   verificação de download que o próprio site ensina (a verificação no navegador ou a assinatura
   OpenPGP). Grave num pendrive de 8 GB ou mais com o método que o site indicar.
2. No notebook offline, dê boot pelo pendrive. Na **tela de boas-vindas (Welcome Screen)**, abra as
   configurações adicionais e ative o **modo offline** ("Offline Mode": desativa toda a rede).
   Não crie armazenamento persistente.
3. Confira que o ícone de rede no canto da tela não mostra nenhuma conexão.

> Os nomes exatos dos menus do Tails mudam entre versões. Em caso de dúvida, consulte a
> documentação oficial em `tails.net` **antes** da cerimônia, no computador online.

### 3.3 A ferramenta do Ian Coleman: baixar e verificar (no computador online)

Use a **v0.5.6** (01/08/2023), a versão testada com este guia. Baixe dois arquivos da página de
releases do repositório `iancoleman/bip39` no GitHub (tag `0.5.6`): `bip39-standalone.html` e
`signature.txt.asc`. Pelo terminal, numa pasta vazia:

```bash
curl -LO https://github.com/iancoleman/bip39/releases/download/0.5.6/bip39-standalone.html
curl -LO https://github.com/iancoleman/bip39/releases/download/0.5.6/signature.txt.asc
```

**1. Obtenha a chave pública do Ian e confira a impressão digital.**

```bash
gpg --keyserver hkps://keyserver.ubuntu.com --recv-keys 5AD5C88083708E93A2966FF49FF1B58CA7B9E6A5
# alternativa: gpg --keyserver hkps://keys.openpgp.org --recv-keys 5AD5C88083708E93A2966FF49FF1B58CA7B9E6A5
gpg --fingerprint ian@iancoleman.io
```

A impressão digital tem que ser exatamente:

```
5AD5 C880 8370 8E93 A296  6FF4 9FF1 B58C A7B9 E6A5
```

Não confie só neste documento: confira o mesmo número em **fontes independentes** (o site do Ian
Coleman, discussões antigas sobre as releases, outra rede/computador). Um bom sinal de
continuidade: a **mesma chave** (criada em outubro de 2021) assinou também a v0.5.4 (18/10/2021) e a
v0.5.5 (13/07/2023). A v0.5.3 foi assinada por uma chave anterior
(`8DA6 044E CA5B 2250 CA84 ECEC 6C0E 00B4 1F23 1F5C`). O Ian não tem chave GPG cadastrada no GitHub.
Para ver a continuidade com os próprios olhos (cada uma tem que dar `Good signature` com a mesma
impressão digital `5AD5 ... E6A5`):

```bash
for v in 0.5.4 0.5.5; do
  curl -L -o sig-$v.asc https://github.com/iancoleman/bip39/releases/download/$v/signature.txt.asc
  gpg --verify sig-$v.asc
done
```

**2. Verifique a assinatura e o hash.**

```bash
gpg --decrypt signature.txt.asc     # verifica E mostra só o texto que foi de fato assinado
sha256sum bip39-standalone.html
```

O `gpg` precisa dizer `Good signature from "Ian Coleman <ian@iancoleman.io>"` e mostrar
`Primary key fingerprint: 5AD5 C880 8370 8E93 A296  6FF4 9FF1 B58C A7B9 E6A5`. O aviso
`WARNING: The key's User ID is not certified with a trusted signature!` (em versões antigas do
gpg: `This key is not certified with a trusted signature!`) é normal (você não assinou a chave
dele); o que importa é a impressão digital conferida por fora. Use `--decrypt` em vez de só
`--verify`: ele imprime exatamente o trecho assinado (`sha256sum bip39-standalone.html` e o hash
logo abaixo), e não um texto que alguém possa ter colado fora da assinatura.

O hash que o `gpg --decrypt` mostrou e o que o `sha256sum` calculou têm que ser **exatamente**:

```
129b03505824879b8a4429576e3de6951c8599644c1afcaae80840f79237695a  bip39-standalone.html
```

Se qualquer coisa não bater: **pare**. Baixe de novo e não use o arquivo.

### 3.4 O verificador independente

Ainda no computador online:

```bash
python3 cerimonia/verificar_carteira.py teste      # todos os testes têm que dar OK
sha256sum cerimonia/verificar_carteira.py bip39-standalone.html
```

Anote num papel os 8 primeiros e os 8 últimos caracteres dos dois hashes. Copie os dois arquivos
para um **segundo pendrive** (limpo, só com eles). No notebook offline você vai recalcular os hashes
e comparar: isso pega arquivo corrompido ou trocado no caminho.

### 3.5 O dado e a superfície

- **Teste da água com sal:** num copo de água, dissolva sal até o d20 boiar. Gire-o e solte umas
  20 vezes. Se a mesma região ficar sempre para cima, há bolha de ar ou lado pesado: troque de dado.
- Confira se o dado tem as 20 faces de 1 a 20, sem repetir, e como ele diferencia o **6** do **9**
  (ponto ou sublinhado).
- **Copo de dados + caixa/bandeja forrada com feltro** (uma caixa de sapato com um pano no fundo
  funciona). Chacoalhe de verdade e jogue: o dado tem que rolar e quicar.

### 3.6 Papelada, ambiente e tempo

- Imprima em [`cerimonia/imprimir/`](../cerimonia/imprimir/index.html), depois de escolher **N** no
  quadro "Quantas carteiras?": o checklist, as N folhas de rolagem (uma por carteira), as folhas de
  cartões-cofre (N cartões + 1 de reserva, 2 por folha, frente e verso: 4 folhas para 7 carteiras,
  5 para 9, 6 para 11, 7 para 13) e a folha de financiamento (1 página até 7 carteiras; 2 páginas
  de 8 a 18). Imprima **antes**, em qualquer impressora: são formulários em branco.
- 2 canetas pretas de ponta fina (que não borrem), N envelopes **opacos** (e uns 2 de sobra), fita ou
  adesivo para lacrar, isqueiro + recipiente de metal (ou picotadora de corte cruzado).
- **Sala:** sem celular (deixe em outro cômodo, não só "virado para baixo"), sem relógio
  inteligente, câmera, assistente de voz ou TV smart; cortinas fechadas; nenhuma impressora; nada de
  janela atrás da tela. Ninguém entra até você terminar.
- **Tempo:** cada carteira leva de 25 a 35 minutos com calma, mais as pausas. Na conta:
  7 carteiras ≈ 3–4 h; 9 ≈ 4–5 h; 11 ≈ 4½–6½ h; 13 ≈ 5½–7½ h. **Com mais de 8 carteiras, divida
  em duas sessões** (por exemplo terça à noite e quarta de manhã). Entre as sessões: termine a
  carteira em andamento antes de parar, desligue o Tails e tranque **juntos** os cartões e **todas**
  as folhas de rolagem (as terminadas e qualquer folha começada). Não destrua nenhuma folha no fim
  da primeira sessão: elas só são destruídas depois que **todos** os testes de restauração, das
  duas sessões, passarem (seção 6). Coma antes. Cansaço gera erro de cópia.

---

## 4. Abrindo a sessão no notebook offline

1. Boot no Tails, **modo offline**, sem persistência. Plugue o pendrive dos arquivos.
2. No gerenciador de arquivos, copie `bip39-standalone.html` para a pasta **Tor Browser** (dentro
   da Pasta pessoal) e `verificar_carteira.py` para a **Pasta pessoal**. (No Tails, o Tor Browser só
   consegue abrir arquivos dessa pasta.) Depois de copiar, **ejete e tire o pendrive dos arquivos**:
   a partir daqui só o pendrive do Tails fica plugado, e nada da cerimônia tem como ir parar num
   pendrive que depois volta para o computador online.
3. Abra o Terminal e confira os hashes contra o seu papel:

   ```bash
   sha256sum ~/verificar_carteira.py ~/"Tor Browser"/bip39-standalone.html
   python3 ~/verificar_carteira.py teste
   ```

   O verificador mostra um aviso em letras grandes se detectar uma rede ativa: se aparecer, pare e
   desligue a rede.

4. Abra o Tor Browser (se ele avisar que o Tor não está pronto, abra mesmo assim: não haverá
   internet) e abra o arquivo `bip39-standalone.html` da pasta **Tor Browser**. O nível de
   segurança tem que ficar em **Padrão/Standard**: a ferramenta precisa de JavaScript.
5. Na página, confira: **Mnemonic Language** = `English` (não clique em `Português`: a lista
   portuguesa gera outras palavras e outra carteira!), **Auto compute** marcado.
6. Deixe o Terminal e o navegador lado a lado. Folha de rolagem nº 1, cartão nº 1, caneta.

---

## 5. A cerimônia, carteira por carteira

Repita os passos 1 a 9 para cada carteira. A folha de rolagem tem um checklist resumido desses
passos; marque cada um.

### Passo 1 · Rolar (≈ 8 min)

- Role e anote **cada** resultado na área "Rolagens brutas", na ordem, inclusive 17–20 (risque
  esses com um X). Dado inclinado, fora da bandeja ou leitura duvidosa: não anote, role de novo.
- Continue até ter **32 rolagens aceitas** (em média 40 rolagens; pode variar de ~33 a ~50).
- **Nunca** "ajude" o dado, não escolha números e não reaproveite rolagens de outra carteira.

### Passo 2 · Converter para hex (≈ 3 min)

- Use a tabela da folha: 1–9 → 1–9, **10 → 0**, 11 → A, 12 → B, 13 → C, 14 → D, 15 → E, 16 → F.
- Escreva os 32 dígitos nos quadrados numerados (8 grupos de 4), na ordem das rolagens aceitas.
- **Confira a conversão inteira uma segunda vez**, rolagem por rolagem. Os erros mais comuns: 10
  virar "10" em vez de "0", pular uma rolagem, anotar uma rejeitada.

### Passo 3 · Ian Coleman: entropia (≈ 5 min)

1. **Recarregue a página com `Ctrl+Shift+R`** (recarga completa) para começar limpo. Não use só o
   F5: no Tor Browser (que é um Firefox), o F5 pode manter caixas marcadas da carteira anterior.
   Confira que os campos `Entropy` e `BIP39 Mnemonic` estão vazios. Se `Show entropy details` já
   aparecer marcado sem o campo `Entropy` visível, desmarque e marque de novo.
2. Marque **`Show entropy details`**.
3. No campo **`Entropy`**, digite os **32 caracteres** (pode ser em minúsculas ou maiúsculas, sem
   espaços). Exatamente 32: com 33, a ferramenta **descarta o primeiro em silêncio**; com 31, gera
   outra coisa.
4. **Depois de digitar**, clique em **`Hex`** (`Hex [0-9A-F]`). Por quê: a ferramenta tenta adivinhar
   o tipo de entropia enquanto você digita, e um "Hex" já marcado de fábrica não desliga essa
   adivinhação. Se os seus 32 dígitos tiverem só algarismos 0–9 (raro, mas possível), ela acha que é
   `base 10` e gera **6 palavras**. O clique depois de digitar corrige isso. (Testado na v0.5.6.)
5. Confira, um por um:

   | Campo                         | Tem que mostrar                                                                                                                         |
   | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
   | `Entropy Type`                | `hexadecimal`                                                                                                                           |
   | `Event Count`                 | `32`                                                                                                                                    |
   | `Avg Bits Per Event`          | `4.00`                                                                                                                                  |
   | `Total Bits`                  | `128`                                                                                                                                   |
   | `Raw Entropy Words`           | `12`                                                                                                                                    |
   | `Filtered Entropy`            | exatamente os 32 dígitos da sua folha                                                                                                   |
   | `Mnemonic Length`             | `Use Raw Entropy (3 words per 32 bits)` (o padrão; **não mude**: as outras opções passam a entropia por SHA-256 e geram outra carteira) |
   | `PBKDF2 rounds`               | `2048 (compatibility)` (o padrão; não mude)                                                                                             |
   | `BIP39 Passphrase (optional)` | **vazio** (nada de senha extra nesta cerimônia)                                                                                         |

   Se aparecer `Some characters have been discarded`, você digitou algo que não é hex: corrija.

6. **Nunca** aperte **`GENERATE`**: ele usa o gerador aleatório do computador e joga fora o seu
   trabalho com o dado.

### Passo 4 · Escrever o cartão (≈ 6 min)

- O campo **`BIP39 Mnemonic`** mostra as 12 palavras. Copie no cartão-cofre, **letra de forma
  MAIÚSCULA, uma letra por quadrado**, na ordem. Os quadrados de borda grossa são as 4 primeiras
  letras: elas já identificam a palavra.
- Confira palavra por palavra, letra por letra. Opcional: compare com o campo `Word Indexes` (são
  as posições na lista, começando em 0).

### Passo 5 · O endereço (≈ 4 min)

1. Desça até **Derivation Path** e clique na aba **`BIP84`**. Confira **`Coin`** = `BTC - Bitcoin`
   e **`BIP32 Derivation Path`** = `m/84'/0'/0'/0`.
2. Na tabela **`Derived Addresses`**, a primeira linha tem `Path` = `m/84'/0'/0'/0/0`. Copie o
   **`Address`** dela (começa com `bc1q`, 42 caracteres) no cartão (o `bc1q` já vem impresso) e na
   folha de financiamento.
3. **Não copie nada** das colunas `Public Key`/`Private Key`, nem do `Account Extended Private Key`
   ou do `BIP32 Root Key`. O único dado privado que sai desta sala são as 12 palavras, no cartão.
4. Opcional: anote o **`Account Extended Public Key`** (`zpub...`) só se quiser montar uma carteira
   de observação depois (veja a [seção 9](#9-depois-do-natal)).

### Passo 6 · Verificação independente (≈ 3 min)

No Terminal:

```bash
python3 ~/verificar_carteira.py hex
```

Digite os 32 dígitos **lendo a folha** (o programa pede; espaços entre os grupos são aceitos).
Nada de copiar e colar do navegador para o Terminal: a graça é cada programa ler o papel. Ele
mostra as 12 palavras, os `Word Indexes`, a zpub e os 3 primeiros endereços. **Tudo** tem que ser
idêntico ao Ian Coleman: as palavras, o `Account Extended Public Key` e os endereços. No fim, aperte
Enter para limpar a tela.

Prefere digitar as rolagens brutas? `python3 ~/verificar_carteira.py dados` aceita os números do
d20 um a um (ou vários separados por espaço), descarta 17–20, mostra o progresso x/32 e confere a
sua conversão de quebra.

### Passo 7 · Teste de restauração (≈ 5 min) — o passo mais importante

O objetivo é provar que **o cartão** (não a tela, não a folha) recupera a carteira.

1. **Recarregue a página** do Ian Coleman com `Ctrl+Shift+R`. Confira que o campo `BIP39 Mnemonic`
   está **vazio** (se ainda mostrar as palavras, o teste não vale: feche a aba e abra o arquivo de
   novo).
2. Pegue o **cartão** e digite as 12 palavras no campo **`BIP39 Mnemonic`**, **lendo o cartão**,
   em **minúsculas** e **por extenso**, separadas por espaço. (Testado: a v0.5.6 **recusa**
   palavras em MAIÚSCULAS e abreviações de 4 letras, com a mensagem `... not in wordlist`.)
3. Aba **`BIP84`**: o endereço `m/84'/0'/0'/0/0` tem que ser **o mesmo do cartão**. Se você deixou
   `Show entropy details` marcado, o campo `Entropy` também volta a mostrar os 32 dígitos da folha.
4. No Terminal, faça o mesmo pelo outro programa, lendo o cartão de novo:

   ```bash
   python3 ~/verificar_carteira.py palavras
   ```

   Aqui pode digitar em maiúsculas e só as 4 primeiras letras. O programa valida cada palavra, o
   checksum, e mostra o endereço, que tem que ser o do cartão. Se você digitar a palavra como está
   no cartão e o programa avisar `corrija a grafia no cartão`, a palavra foi escrita errada (as 4
   primeiras letras salvaram): corrija o cartão com cuidado, ou refaça-o.

5. Deu diferente? **Pare.** Compare palavra por palavra com a tela. Corrija o cartão só se tiver
   certeza absoluta; na dúvida, destrua o cartão e a folha e faça a carteira de novo.

### Passo 8 · Limpar e fechar (≈ 1 min)

- Recarregue a página do Ian Coleman com `Ctrl+Shift+R` e confira que os campos ficaram vazios.
  No Terminal, `clear` (o verificador já oferece limpar a tela no fim).
- Marque o restante do checklist da folha. Data e assinatura no quadro "Conferido na cerimônia" do
  cartão. Cartão no envelope, **ainda aberto**, com o número da carteira por fora.

### Passo 9 · Próxima

Pausa de 2 minutos, água, e volte ao passo 1 com a próxima folha. A cada duas ou três carteiras,
uma pausa maior.

---

## 6. Depois da última carteira

- [ ] Confira todos os cartões contra a folha de financiamento, endereço por endereço, uma última vez.
- [ ] **Desligue o Tails** (ele apaga a memória ao desligar). Guarde o notebook e os pendrives.
- [ ] **Só agora**, com todos os testes de restauração de **todas** as carteiras aprovados (das duas
      sessões, se foram duas), destrua todas as folhas de rolagem e qualquer rascunho: queime por completo num recipiente de metal (e misture as cinzas) ou pique
      em pedaços bem miúdos e jogue em lixos diferentes.
- [ ] Lacre todos os envelopes. Guarde num lugar fechado até o dia 24. Não conte a ninguém.
- [ ] Envelopes de crianças e adolescentes (os marcados com **C** na folha de financiamento): escreva
      por fora "Entregar aos pais de ___" e separe junto deles o bilhete para os pais e o cartão kids.
- [ ] A **folha de financiamento** (só endereços, que são públicos) pode ir para o computador
      online. Ela liga nomes a endereços: guarde-a com discrição.

---

## 7. Financiamento (22–23/12)

### 7.1 O caminho recomendado

1. **Um único saque** da corretora para a **sua** carteira (por exemplo, a Sparrow no seu computador).
   Corretoras costumam segurar saques de cripto por 24–72 h depois de um depósito via PIX, ou
   exigir carência para cadastrar endereço novo: **compre hoje**.
2. Da sua carteira, **uma única transação em lote**, com N saídas (uma por pessoa) + o troco.
   É mais barato e mais simples de conferir do que N saques separados (cada saque da corretora
   paga a taxa fixa dela).
3. **Copie cada endereço da folha de financiamento e confira caractere por caractere** com o
   cartão (ou com a folha, que foi conferida 2×). No mínimo os 6 primeiros e os 6 últimos; o ideal é
   todos. O checksum do formato bech32 (`bc1q...`) faz a carteira **recusar** praticamente qualquer
   erro de digitação, mas não protege contra colar o endereço da pessoa errada.
4. Deixe o **RBF** (Replace-By-Fee) ligado: se a taxa ficar baixa, dá para acelerar depois.
5. Escolha a taxa olhando o `mempool.space` (sem pressa: "~1 hora" ou "baixa prioridade" serve).
6. Antes de assinar, confira na tela de revisão: N destinos certos, valores certos, troco voltando
   para você, taxa razoável.
7. Depois de enviada, aguarde confirmação e procure **cada** endereço no `mempool.space`. Marque
   "Chegou" na folha e anote o txid.

### 7.2 A conta da taxa

Transações com endereços SegWit nativos (`bc1q`) têm tamanho aproximado de
**10,5 + 68 × entradas + 31 × saídas** vbytes (vB). A taxa é tamanho × sat/vB:

O lote com 1 entrada e N presentes + o troco tem **10,5 + 68 + 31 × (N + 1)** vB:

| Lote (1 entrada)                 |  Tamanho | a 5 sat/vB | a 20 sat/vB | a 50 sat/vB |
| -------------------------------- | -------: | ---------: | ----------: | ----------: |
| 7 presentes + troco (8 saídas)   | ≈ 327 vB | 1.635 sats |  6.540 sats | 16.350 sats |
| 9 presentes + troco (10 saídas)  | ≈ 389 vB | 1.945 sats |  7.780 sats | 19.450 sats |
| 11 presentes + troco (12 saídas) | ≈ 451 vB | 2.255 sats |  9.020 sats | 22.550 sats |
| 13 presentes + troco (14 saídas) | ≈ 513 vB | 2.565 sats | 10.260 sats | 25.650 sats |

Com 2 entradas, some 68 vB. Envios separados (1 entrada e 2 saídas cada, ≈ 141 vB) custam N vezes
isso: para 11 pessoas, 11 × 141 = 1.551 vB (7.755 sats a 5 sat/vB, 31.020 sats a 20 sat/vB), mais de
3 vezes o lote. A folha de financiamento faz esta conta sozinha para o N escolhido.

### 7.3 Quanto dar: as taxas futuras comem presentes pequenos

Quando cada familiar for mover os sats (na missão Independência), vai pagar uma transação simples
de ~110 vB (1 entrada, 1 saída). Essa taxa **não depende do valor**:

|     Presente | a 5 sat/vB (548 sats) | a 20 sat/vB (2.190 sats) | a 50 sat/vB (5.475 sats) |
| -----------: | --------------------: | -----------------------: | -----------------------: |
|  25.000 sats |                  2,2% |                     8,8% |                    21,9% |
|  50.000 sats |                  1,1% |                     4,4% |                    10,9% |
| 100.000 sats |                  0,5% |                     2,2% |                     5,5% |
| 250.000 sats |                  0,2% |                     0,9% |                     2,2% |

**Recomendação: no mínimo 100 mil sats por pessoa.** Abaixo de 50 mil, um dia de rede cheia leva
10% a 20% do presente só na primeira transação. A conversão para reais depende do preço do dia (use
a calculadora do site).

### 7.4 Privacidade (o preço da simplicidade)

Uma transação em lote liga, para sempre e em público, todos os endereços entre si e à sua carteira (e a
corretora sabe que o saque foi seu). Para um presente de família isso é aceitável; só saiba que é
assim. Quando cada pessoa fizer a Independência, os sats levam esse histórico junto.

---

## 8. Entrega (24/12)

Cada adulto recebe: o **envelope lacrado** (cartão-cofre) e o **cartão de boas-vindas** do site
(endereço do site + QR). Deixe claro que **são coisas diferentes**: o cartão de boas-vindas só leva ao
site; ele não abre a carteira.

**Roteiro de 5 minutos:**

1. "Aqui dentro tem bitcoin de verdade, seu. Este cartão **é** o dinheiro: quem tiver as 12
   palavras tem o bitcoin."
2. "Abra só em lugar reservado. Nunca fotografe, nunca digite em site ou aplicativo (a única exceção será a missão Independência, que a gente faz junto), nunca mande
   por mensagem. Ninguém de 'suporte' vai te procurar: quem procura é golpista."
3. "O endereço no cartão é público: dá para ver o saldo no mempool.space."
4. "O preço sobe e desce muito. Se cair 30% em janeiro, é normal. Pense em anos."
5. "Aponte a câmera para o QR do outro cartão, abra o site e faça as missões no seu ritmo (o progresso
   fica salvo no seu celular). Em janeiro a gente
   senta junto e faz a missão Independência."
6. "Guarde o envelope fechado, num lugar seco e seguro, onde você acharia daqui a 10 anos."

Para avós: sem jargão; mostre o saldo no seu celular pelo endereço público (nunca pelas palavras).
Para quem tem menos de 18 anos, a entrega é diferente: veja a seção a seguir.

### Carteiras para crianças e adolescentes

A carteira de um sobrinho é criada **exatamente do mesmo jeito** (mesma folha, mesmo cartão-cofre,
mesmo teste de restauração). O que muda é **quem guarda** e **como se conversa**. A regra desta seção:
**o cofre é da criança, mas o envelope fica guardado com os pais (ou responsáveis) até ela crescer.**
Nunca peça a uma criança que guarde, leia, digite, fotografe ou mostre as 12 palavras.

**1. Fale com os pais ANTES (hoje ou amanhã, não no dia 24).** O presente é para o filho deles, mas a
decisão também é deles: são eles que vão guardar o envelope por anos. Combine que eles:

- aceitam guardar o envelope **lacrado** num lugar seguro e seco (o cuidado de um documento importante
  ou de dinheiro vivo) e não vão abrir, fotografar ou digitar as palavras;
- sabem que o preço sobe e desce muito, e que o presente é para guardar por muitos anos;
- topam fazer a **Independência junto com você e com o filho quando ele crescer** (por exemplo, aos 18);
- sabem o que a criança vai ouvir de você (o roteiro abaixo) e que o site kids tem uma página para
  eles (btc2myfamily.io/kids/, "Para os pais").

Se os pais preferirem que não, respeite: dê outro presente e deixe a ideia para mais tarde.

**2. Na cerimônia e no financiamento.** No cartão-cofre, "Para:" com o nome da criança. Na folha de
financiamento, ao lado de cada nome, **circule A (adulto) ou C (criança)**: é essa marca que garante
que, na hora de montar os kits, cada envelope de criança vá para os pais certos. Escreva por fora do
envelope: "Entregar aos pais de ___".

**3. O kit da criança vai para duas pessoas diferentes:**

| Para quem              | O quê                                                                                   |
| ---------------------- | --------------------------------------------------------------------------------------- |
| Os pais (responsáveis) | O envelope lacrado (cartão-cofre) + um bilhete curto, escrito à mão                     |
| A criança              | O cartão kids (`site/imprimir/cartao-kids.html`), com o QR para btc2myfamily.io/kids/  |

O cartão kids só leva ao site; ele não abre o cofre. Modelo de bilhete para os pais:

> "Este envelope é o cofre de bitcoin de ___. Dentro estão as 12 palavras: quem vê as palavras pode
> levar o dinheiro. Guardem fechado, num lugar seguro e seco, e nunca abram, fotografem ou digitem as
> palavras. Ninguém de verdade vai pedir essas palavras: se alguém pedir, é golpe. Quando ___ crescer
> (combinamos aos 18 anos), fazemos juntos a missão Independência. Qualquer dúvida, me liguem."

**4. As 3 regras de ouro das crianças.** Use sempre este texto, exatamente assim (é o mesmo do cartão
kids e do site kids):

> 1. "As 12 palavras são o segredo do seu cofre: nunca mostre, fotografe ou digite em lugar nenhum. O envelope fica guardado com seus pais."
> 2. "Se alguém pedir suas palavras — no jogo, na internet ou pessoalmente — é golpe. Conte para um adulto de confiança."
> 3. "O preço do bitcoin sobe e desce: ele é para guardar por muitos anos, até você crescer."

**5. Roteiro de 3 minutos, por idade** (com os pais do lado; entregue o envelope **aos pais** na frente
da criança, para ela ver onde o cofre fica guardado):

- **6 a 8 anos.** "Você ganhou um presente diferente: bitcoin! É um dinheiro da internet. Ninguém pode
  fabricar mais, e ninguém pode tirar ele de você." Mostre o envelope: "O segredo do seu cofre são 12
  palavras, que estão aqui dentro. Seus pais vão guardar para você, como um tesouro." Leia as 3 regras
  devagar, uma por vez, e peça para ela repetir do jeito dela. Entregue o cartão kids: "Com um adulto,
  o Bitinho te mostra tudo no site. Tem um botão que lê em voz alta."
- **9 a 11 anos.** "Isto é bitcoin de verdade, seu. Ele fica num cofre que só abre com 12 palavras
  secretas. Quem vê as palavras consegue pegar o bitcoin, por isso elas ficam lacradas com seus pais."
  Leia as 3 regras e pergunte: "Se alguém no jogo disser que te dá um prêmio em troca das suas palavras,
  o que você faz?" (resposta: é golpe, conta para um adulto). Entregue o cartão kids: "No site tem
  missões, quiz e conquistas. Faz a primeira hoje?"
- **12 a 14 anos.** "Isto é bitcoin de verdade, numa carteira de autocustódia: não tem banco no meio.
  Quem tem as 12 palavras tem o dinheiro; por isso o envelope fica lacrado com seus pais até você
  crescer. Ninguém pode congelar esse dinheiro ou imprimir mais dele, e esse poder vem junto com
  responsabilidade." Leia as 3 regras. "O preço vai subir e cair, às vezes muito. É para muitos anos."
  Entregue o cartão kids e convide: "Quando se sentir pronto, encara o site dos adultos também."
- **15 a 17 anos.** Mesmo cuidado: o envelope segue o que você combinou com os pais (o normal é ficar
  com eles até os 18). A conversa pode ser a de adulto (roteiro de 5 minutos acima) e o site adulto,
  com as 3 regras das crianças no lugar das de adulto.

**6. Independência: "quando eu crescer".** Para menores de idade, a missão Independência **não** é em
janeiro. Ela acontece mais tarde, junto com os pais (por exemplo, aos 18 anos): o jovem cria a própria
carteira, com palavras que só ele conhece, e transfere tudo para ela. Até lá, ninguém mexe nos sats,
e o envelope continua lacrado com os pais. No site kids, essa é a missão "Quando eu crescer".

---

## 9. Depois do Natal

- **Missão Independência, pessoalmente, com cada adulto** (janeiro; para os sobrinhos menores de
  idade, só quando crescerem, junto com os pais: veja
  [Carteiras para crianças e adolescentes](#carteiras-para-crianças-e-adolescentes)): a pessoa instala uma carteira
  confiável no **próprio** celular (ou computador), cria uma carteira **nova** (escreve as
  **próprias** 12 palavras, que você não vê), testa esse backup novo restaurando a carteira ainda
  vazia e só então transfere todo o saldo do presente para ela. É o mesmo passo a passo da missão
  Independência do site. Para assinar essa transferência,
  as palavras do cartão do presente precisam ser digitadas uma única vez, num app de carteira
  confiável: é a **única exceção**, e é exatamente por isso que depois aquele cartão fica vazio e
  vira lembrança. A partir daí, só ela conhece as palavras.
- **Você não guarda cópias.** Nenhuma foto, nenhum rascunho, nenhuma folha de rolagem.
  Se decidir manter um backup lacrado para um familiar idoso, que isso seja **explícito e
  consentido**: a pessoa sabe, concorda, e vocês combinam onde ele fica e quando é destruído.
- **Carteira de observação (opcional):** com a zpub (`Account Extended Public Key`) dá para ver
  saldo e endereços num app sem conseguir gastar. O custo: quem tiver a zpub vê **todo** o
  histórico daquela carteira, para sempre. Se fizer isso para ajudar alguém, que seja com o
  consentimento da pessoa, e apague depois da Independência.

---

## 10. Linha do tempo (21–24/12)

**Segunda, 21/12 (hoje)**

- [ ] Ler este guia inteiro.
- [ ] Comprar os bitcoins na corretora (por causa das carências de saque).
- [ ] Gravar e verificar o pendrive do Tails.
- [ ] Baixar e verificar o Ian Coleman v0.5.6 (assinatura + SHA-256). Rodar `verificar_carteira.py teste`.
- [ ] Imprimir os materiais (escolha N no quadro "Quantas carteiras?"). Comprar/separar d20, copo,
      feltro, envelopes, canetas.

**Terça, 22/12**

- [ ] Preparar o notebook (BIOS: Wi-Fi/Bluetooth desligados ou placa removida).
- [ ] Teste do d20 na água com sal.
- [ ] Ensaio de 15 minutos com uma carteira de **teste** (rolagens de mentira, cartão marcado
      "TESTE", depois destruído), só para pegar o jeito da ferramenta.
- [ ] **Falar com os pais dos sobrinhos** hoje (seção "Carteiras para crianças e adolescentes"):
      eles guardam o envelope, e a Independência é quando a criança crescer.
- [ ] **Cerimônia** (à noite; 25–35 min por carteira: 7 ≈ 3–4 h, 11 ≈ 4½–6½ h). Com mais de 8
      carteiras, divida em duas sessões (terça à noite e quarta de manhã), tudo trancado entre elas.
      Destruir as folhas de rolagem só no fim, com **todos** os testes de restauração aprovados.
- [ ] Sacar da corretora para a sua carteira.

**Quarta, 23/12**

- [ ] Transação em lote para todos os endereços (RBF ligado). Conferir cada um no mempool.space.
- [ ] Imprimir os cartões de boas-vindas (adultos) e os cartões kids (`site/imprimir/cartao-kids.html`).
      Escrever os bilhetes para os pais. Montar os kits (envelopes **C** separados, para os pais).

**Quinta, 24/12**

- [ ] Entrega: roteiro de 5 minutos para adultos; para os sobrinhos, roteiro de 3 minutos por idade,
      com o envelope entregue aos pais. Marcar as datas da Independência dos adultos.

> Atrasou? Os endereços não mudam: entregue os cartões no dia 24 e envie os sats no dia 25.
> Nunca encurte a cerimônia para caber no prazo.

---

## 11. E se...?

**Descobri depois que uma palavra do cartão está errada ou ilegível.** Se o teste de restauração
foi feito lendo o cartão, isso não deveria acontecer. Se acontecer (borrão, água): no notebook
offline, rode `python3 ~/verificar_carteira.py recuperar`, digite as palavras com `?` no lugar da
ilegível e o endereço `bc1q...` do cartão. O programa testa as 2048 possibilidades e mostra a frase
que gera aquele endereço. Sem saber qual palavra está errada, ele testa trocar cada uma das 12
(minutos num notebook antigo). Funciona para **uma** palavra errada; duas já é outra história, por
isso a conferência na hora importa tanto. Depois de recuperar, faça a Independência logo.

**O cartão se perdeu.** Antes da entrega: se você ainda tem a folha de rolagem, refaça o cartão a
partir dela e faça o teste de restauração. Se não tem mais, e o endereço já tem saldo, não há como
mover os sats sem as palavras: o valor está perdido (e exposto a quem achar). Depois da entrega:
peça para a pessoa procurar com calma; se ela achar, Independência imediata. Se outra pessoa
achar, ela pode levar o dinheiro.

**O dado caiu da mesa / parou inclinado / fiquei em dúvida na leitura.** Não anote. Role de novo.
Sempre.

**Errei a conversão de uma rolagem e já gerei as palavras.** Tudo bem, desde que você não tenha
escrito o cartão: corrija a folha, recarregue a página e recomece do passo 3. Se o cartão já foi
escrito, destrua-o e faça outro com a folha corrigida.

**Faltou luz no meio.** O Tails roda na memória: o que estava na tela some (ótimo). As carteiras já
terminadas estão nos cartões e nas folhas. A carteira em andamento recomeça do passo 3 a partir da
folha. Por isso: bateria carregada e folhas destruídas só no fim.

**A ferramenta mostrou outro número de palavras (6, 9, 15...).** Você digitou um número de
caracteres diferente de 32 ou a ferramenta adivinhou outro tipo de entropia. Clique em `Hex`
depois de digitar e confira `Total Bits` = `128` e `Event Count` = `32`. Só aceite 12 palavras.

**O Python e o Ian Coleman deram resultados diferentes.** Pare. Quase sempre é digitação (um
caractere trocado no hex). Digite de novo nos dois, lendo a folha. Persistindo, não use aquela
carteira: descarte e faça outra.

**Mandei os sats para o endereço errado.** Se foi trocado entre duas pessoas da família, entregue os
envelopes de acordo com o valor que cada endereço recebeu (ou ajuste com uma nova transação). Se o
endereço não é de nenhum cartão (algo praticamente impossível com o checksum bech32 e a conferência
2×), o valor está perdido. Por isso a conferência é antes de assinar.

**A transação ficou "presa" sem confirmar.** Com RBF ligado, aumente a taxa na sua carteira
("bump fee"). Sem RBF, espere: com taxa razoável ela confirma.

**Posso reaproveitar o notebook?** Sim, mas como **máquina offline** da família, para sempre (por
exemplo, para futuras carteiras ou para o teste de restauração de alguém). Nunca mais o conecte à
internet. Com o Tails, nada foi gravado no disco interno.

**Posso usar o GENERATE só desta vez?** Não. O ponto da cerimônia é não depender do gerador
aleatório de nenhum computador.

**Posso pôr uma senha extra (BIP39 passphrase) para mais segurança?** Não para presentes. Senha
esquecida = dinheiro perdido, e familiares esquecem. 128 bits já bastam.

---

## 12. Por que confiar neste verificador?

O `cerimonia/verificar_carteira.py` existe para ser **uma segunda implementação, independente do
código do Ian Coleman**. Se dois programas escritos separadamente chegam às mesmas palavras, à mesma
zpub e aos mesmos endereços a partir dos mesmos 128 bits, um erro (ou uma adulteração) idêntico nos
dois é extremamente improvável.

Seja honesto com você mesmo: ele foi escrito para este projeto (com ajuda de um assistente de IA) e
não é uma biblioteca auditada por milhares de pessoas. Por isso ele foi construído para ser fácil
de auditar e se autoverifica:

- **Um arquivo só, Python 3.8+, só biblioteca padrão**, sem rede, sem gravar arquivos, sem mostrar
  chaves privadas. Comentado em português, seção por seção: lista BIP39, d20, RIPEMD-160,
  secp256k1, base58check, bech32, BIP39, BIP32, BIP84.
- **Na inicialização**, confere o SHA-256 da lista de palavras embutida contra o arquivo oficial
  (`2f5eed53...b24dbda`) e roda um autoteste rápido (vetor oficial do BIP84). Se falhar, se recusa
  a continuar.
- **`teste`** roda os vetores oficiais: 24 vetores BIP39 da Trezor (com a senha `TREZOR`), o vetor 1
  do BIP32 (incluindo derivação pública), os vetores do BIP84 (zprv/zpub, `/0/0`, `/0/1`, troco
  `/1/0` e as chaves WIF), vetores de bech32 válidos e inválidos do BIP173, RIPEMD-160, múltiplos de
  G na secp256k1 e a tabela do d20.
- Cada endereço é calculado **por dois caminhos** (derivação privada e derivação pública a partir da
  zpub) e os dois precisam bater.
- `cerimonia/test_verificar_carteira.py` tem 67 testes automáticos (`python3 -m unittest discover -s
cerimonia -v`), incluindo checksum errado, palavra inexistente, prefixos de 4 letras, 31/33
  caracteres hex, hex inválido, d20 fora de 1–20, entropia toda 0 e toda 1, e a recuperação.

**Teste cruzado com a ferramenta real** (feito em 21/12/2026, com o `bip39-standalone.html` v0.5.6
verificado, dirigido automaticamente num navegador sem rede por
`cerimonia/dev/crosscheck_iancoleman.cjs`):

- **43 de 43** entropias de 32 dígitos hex idênticas (30 aleatórias + 13 casos de borda: tudo zero,
  tudo F, só algarismos 0–9, só 0/1, só 1–6, só 0–5, padrões dos vetores Trezor, bit alto/baixo
  isolado, metade F/metade 0, `DEADBEEF`, minúsculas). Em cada uma: as 12 palavras, os
  `Word Indexes`, o painel de entropia (`hexadecimal`, 32 eventos, `4.00`, 128 bits, 12 palavras,
  `Filtered Entropy`), o `Account Extended Public Key` da aba BIP84 e os 3 primeiros endereços.
- **8 de 8** restaurações pelo campo `BIP39 Mnemonic` idênticas (endereços, zpub e o campo
  `Entropy` voltando aos mesmos 32 dígitos).
- **24 de 24** restaurações no modo `palavras` do Python (minúsculas, MAIÚSCULAS e 4 letras).
- Revisão independente na mesma data: o teste cruzado rodou de novo com **40 entropias aleatórias
  novas** (53 de 53 idênticas, 8 de 8 restaurações, 24 de 24 no modo `palavras`), e o verificador
  foi comparado com os arquivos oficiais baixados na hora: os 24 vetores em inglês do
  `vectors.json` da Trezor, os vetores 1–3 do BIP32 (14 chaves, privadas e públicas), todos os
  valores do BIP84 (zprv/zpub raiz e da conta, WIF, chaves públicas e endereços) e a lista
  `english.txt` (SHA-256 `2f5eed53...b24dbda`). Zero divergências.
- O mesmo teste documentou os comportamentos que este guia ensina: a ferramenta recusa MAIÚSCULAS e
  abreviações, e a autodetecção de tipo só é corrigida clicando em `Hex` **depois** de digitar
  (em 8 dos 13 casos de borda ela tinha adivinhado `binary`, `base 10`, `base 6` ou `base 6 (dice)`).

**Como auditar você mesmo, em 20 minutos:** leia o começo do arquivo (o que ele faz e não faz),
procure por `open(` (só lê `/proc` e `/sys` para o aviso de rede), confirme que não há `import socket`,
`urllib` ou `subprocess`, rode `teste` e compare uma carteira com o Ian Coleman.

---

## 13. Referências

- BIP39 (palavras), BIP32 (derivação), BIP84 (endereços `bc1q`), BIP173 (bech32): repositório
  `bitcoin/bips` no GitHub.
- Vetores de teste BIP39: `trezor/python-mnemonic`, arquivo `vectors.json`.
- Ian Coleman, BIP39 Tool v0.5.6: repositório `iancoleman/bip39`, releases.
- Tails: `tails.net` (instalação, verificação do download, modo offline).
- Taxas e confirmações: `mempool.space`.
- Os materiais impressos: [`cerimonia/imprimir/`](../cerimonia/imprimir/index.html). O verificador:
  [`cerimonia/README.md`](../cerimonia/README.md).

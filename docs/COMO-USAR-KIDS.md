# Versão kids: como usar e criar páginas

A versão kids mora em `site/kids/` e é publicada junto com o resto
(`https://btc2myfamily.io/kids/`). Ela usa o **mesmo motor** (`site/js/app.js`), as
**mesmas ferramentas** (`site/js/ferramentas.js`) e o **mesmo estilo** (`site/estilo.css`)
dos adultos. Só mudam os **dados** (pasta `kids/js/`) e um estilo extra (`kids/kids.css`).
Tudo do guia dos adultos (`docs/COMO-USAR-OS-BLOCOS.md`) continua valendo: avisos,
passos, números, tabela, perguntas, cartões, botões, `data-quiz`, `data-concluir`...

## 1. Onde fica cada coisa

| Arquivo | Para que serve |
| --- | --- |
| `kids/index.html`, `jornada.html`, `progresso.html`, `presente.html`, `pais.html`, `glossario.html`, `ferramentas.html` | Páginas kids. |
| `kids/missoes/_modelo.html` | Modelo de missão kids. Copie para `kids/missoes/SLUG.html`. |
| `kids/kids.css` | Letra maior, cores kids, Bitinho, botão Ouvir, caixas novas. |
| `kids/js/dados.js` | `B2M_CONFIG` (menu, rodapé, frases do motor), regras de ouro, missões, níveis, conquistas, XP, IPCA. |
| `kids/js/quizzes.js` | As perguntas de TODOS os quizzes kids, um bloco por missão (`// ===== Missão N: título =====`). |
| `kids/js/glossario-dados.js`, `golpes-dados.js`, `recursos-dados.js` | Glossário, jogo de golpes e recursos kids (mesmo formato dos arquivos dos adultos em `site/js/`). |

**Slugs (iguais aos dos adultos):** `seu-presente`, `dinheiro`, `bitcoin`, `como-funciona`,
`chaves-e-carteiras`, `enviar-e-receber`, `comprar-e-vender`, `golpes`, `independencia`,
`continue-estudando` (este último sem quiz).

O progresso kids fica no aparelho com a chave `b2m-kids-progresso-v1` e **nunca** se mistura
com o dos adultos (`b2m-progresso-v1`). O tema claro/escuro é o mesmo nos dois sites.

## 2. Regras do conteúdo kids (obrigatórias)

- **Quem guarda o envelope:** o envelope lacrado com as 12 palavras fica com os
  **pais/responsáveis** até a criança crescer. Frases-chave: “o cofre é seu, mas o envelope
  fica guardado com seus pais/responsáveis” e “se alguém pedir suas palavras, é golpe: chame
  um adulto de confiança”.
- **Nunca** diga à criança para guardar, ler, digitar, fotografar ou mostrar as palavras.
  Nunca crie campo que aceite palavras.
- **Independência para crianças = “Quando eu crescer”:** um passo futuro, feito junto com um
  adulto (por exemplo, aos 18 anos).
- **As 3 regras de ouro, sempre com este texto exato** (já estão em `kids/js/dados.js`; use
  `<ol data-regras-de-ouro></ol>` para mostrar):
  1. As 12 palavras são o segredo do seu cofre: nunca mostre, fotografe ou digite em lugar nenhum. O envelope fica guardado com seus pais.
  2. Se alguém pedir suas palavras — no jogo, na internet ou pessoalmente — é golpe. Conte para um adulto de confiança.
  3. O preço do bitcoin sobe e desce: ele é para guardar por muitos anos, até você crescer.
- **Fatos verdadeiros, mesmo simplificados:** um bloco novo a cada ~10 minutos *em média*;
  no máximo 21 milhões de bitcoins; 1 bitcoin = 100 milhões de satoshis; ninguém consegue
  “adivinhar” as palavras na prática, mas quem **vê** as palavras pode levar as moedas.
- **Tom:** escreva para uma criança de ~9 anos. Frases curtas, uma ideia por parágrafo,
  exemplos do dia a dia (figurinhas, cofrinho, lanche, caixinha de correio), emoji como
  enfeite (`<span aria-hidden="true">🔑</span>`), palavra nova sempre com explicação simples.
  Divertido, sem tratar como bebê. Sem medo exagerado e sem discurso político: soberania é
  “dinheiro que você mesmo guarda e que ninguém pode congelar ou imprimir mais”.
- **Idades:** 6–8 anos leem com um adulto ou apertam 🔊 Ouvir; caixa `.pequenos` com a ideia
  em uma frase; caixa `.desafio-maiores` (12+) com uma ideia a mais; 13–14 anos podem ir para
  o site dos adultos (`../index.html` na raiz kids, `../../index.html` nas missões).

## 3. Esqueleto de página kids (na pasta `kids/`)

```html
<!doctype html>
<!-- NOME DA PÁGINA: diga aqui, em uma frase, o que dá para editar nela. -->
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Título · btc2myfamily kids</title>
  <meta name="description" content="Uma frase sobre a página.">
  <meta name="theme-color" content="#fffaf3" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0f0b1d" media="(prefers-color-scheme: dark)">
  <link rel="icon" href="../img/favicon.ico" sizes="any">
  <link rel="icon" href="../img/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="../img/apple-touch-icon.png">
  <link rel="stylesheet" href="../estilo.css">
  <link rel="stylesheet" href="kids.css">
  <script>/* tema claro/escuro antes de desenhar (evita piscar). Não precisa mexer. */try{var t=localStorage.getItem('b2m-tema');if(t==='escuro'||(t!=='claro'&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}</script>
</head>
<body data-raiz="">
  <a class="pular" href="#conteudo">Pular para o conteúdo</a>
  <div id="cabecalho"></div>
  <main id="conteudo" tabindex="-1">
    <header class="cabeca-pagina">
      <div class="conteiner" data-ouvir>
        <p class="sobretitulo">Rótulo curto</p>
        <h1>Título da página</h1>
        <p class="intro">Uma ou duas frases.</p>
      </div>
    </header>
    <!-- seções aqui -->
  </main>
  <div id="rodape"></div>
  <script src="js/dados.js"></script>
  <script src="../js/ferramentas.js"></script>
  <script src="../js/app.js"></script>
</body>
</html>
```

`data-raiz=""` quer dizer “a raiz é a pasta kids”. Links do menu, rodapé e missões são
montados a partir dela. Links dentro de `kids/`: `missoes/bitcoin.html`, `glossario.html#satoshi`.
Para o site dos adultos: `../index.html`.

### Missões (`kids/missoes/SLUG.html`) — cuidado com os caminhos

Copie `kids/missoes/_modelo.html`. Lá, `../` é a pasta `kids/` e `../../` é a raiz do site:

| Coisa | Caminho na missão |
| --- | --- |
| estilo | `../../estilo.css` e depois `../kids.css` |
| ícones | `../../img/...` |
| dados kids | `../js/dados.js` |
| quizzes kids | `../js/quizzes.js` |
| ferramentas e motor | `../../js/ferramentas.js` e `../../js/app.js` |
| links kids | `../glossario.html`, `bitcoin.html` (outra missão), `../index.html` (início kids) |
| site dos adultos | `../../index.html` |

`<body data-raiz="../" data-missao="SLUG">`, e troque `bitcoin` por SLUG em `data-quiz`
e `data-concluir`.

### Ordem dos scripts (sempre no fim do `<body>`)

```html
<!-- página em kids/ -->
<script src="js/dados.js"></script>              <!-- sempre, primeiro (dados kids) -->
<script src="js/glossario-dados.js"></script>    <!-- só se usar data-glossario -->
<script src="js/golpes-dados.js"></script>       <!-- só se usar o jogo golpe-ou-nao -->
<script src="js/recursos-dados.js"></script>     <!-- só se usar data-recursos -->
<script src="../js/ferramentas.js"></script>     <!-- sempre -->
<script src="../js/app.js"></script>             <!-- sempre, por ÚLTIMO -->

<!-- missão em kids/missoes/ -->
<script src="../js/dados.js"></script>
<script src="../js/quizzes.js"></script>         <!-- missões com quiz -->
<script src="../../js/ferramentas.js"></script>
<script src="../../js/app.js"></script>
```

`jornada.html`, `progresso.html` e `index.html` **não** carregam quiz nenhum: o motor usa o
`hasQuiz` de `kids/js/dados.js` para contar quizzes e XP.

## 4. Quizzes (`kids/js/quizzes.js`)

Mesmo formato dos adultos (`site/js/quizzes.js`): um arquivo só, com um bloco por missão
separado por `// ===== Missão N: título =====`. Cada bloco é assim (atenção à vírgula
entre um bloco e o próximo):

```js
  // ===== Missão 2: O que é dinheiro? =====
  "dinheiro": {
    "id": "dinheiro",
    "missionSlug": "dinheiro",
    "title": "Quiz: o que é dinheiro?",
    "passPct": 60,
    "questions": [
      {
        "id": "q1",
        "prompt": "Pergunta curta e clara?",
        "options": [
          { "id": "a", "text": "Resposta curta." },
          { "id": "b", "text": "Outra resposta." },
          { "id": "c", "text": "Mais uma." }
        ],
        "correctOptionId": "b",
        "explanation": "Uma ou duas frases explicando a resposta certa, com carinho."
      }
    ]
  },
```

Dicas: 4 a 6 perguntas, 3 opções curtas, uma situação do dia a dia por pergunta, sem
pegadinha. A conquista “Detetive anti-golpe” vem de acertar **todas** do quiz `golpes`.

## 5. Blocos novos da versão kids

### Caixa para os pequenos (👶, a ideia em uma frase)

```html
<div class="pequenos">
  <p class="caixa-titulo">Em uma frase</p>
  <p>O bitcoin é um dinheiro da internet que ninguém controla sozinho.</p>
</div>
```

### Desafio dos maiores (🚀, 12+)

```html
<div class="desafio-maiores">
  <p class="caixa-titulo">Desafio dos maiores (12+)</p>
  <p>Uma ideia mais funda e uma pergunta para pensar.</p>
</div>
```

### Para fazer junto (👨‍👩‍👧, atividade com um adulto)

```html
<div class="para-fazer-junto">
  <p class="caixa-titulo">Para fazer junto</p>
  <p>Uma atividade de 5 minutos com um adulto.</p>
</div>
```

O emoji de cada caixa aparece sozinho (não escreva no título). Sugestão por missão: um
`.pequenos` no começo, um `.desafio-maiores` e um `.para-fazer-junto` no fim do texto.

### Bitinho, o mascote

```html
<div data-bitinho></div>                     <!-- só o desenho -->
<div data-bitinho>                           <!-- desenho + balão de fala -->
  <p>Oi! Eu sou o Bitinho. Sabia que...?</p>
</div>
```

O `js/app.js` desenha o Bitinho (moedinha laranja sorridente). Tamanho grande no herói:
`<div class="heroi-bitinho" data-bitinho></div>`. Não copie o desenho à mão.

### Botão “🔊 Ouvir” (leitura em voz alta)

- **Automático** em cada `<h2>` que é filho direto de `<article class="texto">` (lê a seção
  até o próximo `<h2>`) e em cada pergunta do quiz (lê a pergunta e as opções) e no resultado.
- **Em qualquer outro bloco:** coloque `data-ouvir` (opcional: um nome, `data-ouvir="as regras"`).
  O botão entra logo depois do primeiro título do bloco (ou no fim do balão do Bitinho).
- Lê só o texto visível: pula emojis com `aria-hidden="true"`, botões, ferramentas, respostas
  de `<details>` fechados e tudo com `data-nao-ler`.
- Usa a voz pt-BR do aparelho. Sem voz em português (ou sem a API), o botão não aparece e o
  resto funciona igual. Por isso, escreva sempre “aperte 🔊 Ouvir **ou** leia com um adulto”.

### Outros enfeites kids

| Classe | Uso |
| --- | --- |
| `ul.idades > li.cartao.idade` + `span.idade-faixa` | Cartões “para cada idade” (faixa colorida no topo). |
| `.convite-adultos` | Caixa roxa convidando 13+ para o site dos adultos. |
| `ul.pais-resumo > li > strong` | Resumo rápido em cartõezinhos (página dos pais). |

Classes dos adultos que combinam bem: `aviso-*` (use “Você sabia?” como título de
`aviso-curiosidade`), `passos`, `numeros`, `lista-sim`/`lista-nao`, `pergunta`, `cartao`,
`grade-2`/`grade-3`, `alerta-forte`, `resumo-rapido`.

## 6. Ferramentas na versão kids

Mesma linha dos adultos: `<div data-ferramenta="minerador"></div>`. Nomes: `calculadora-sats`,
`preco`, `inflacao`, `hash`, `minerador`, `dado`, `golpe-ou-nao`, `endereco`, `taxas`,
`oferta`, `halving`. Os textos das ferramentas são os mesmos dos adultos; os **dados** vêm dos
arquivos kids (`kids/js/golpes-dados.js`, `recursos-dados.js`, IPCA em `kids/js/dados.js`).
Lista de recursos: `<div data-recursos></div>` (com `kids/js/recursos-dados.js` carregado).

## 7. `B2M_CONFIG` (em `kids/js/dados.js`)

| Chave | O que faz |
| --- | --- |
| `chaveProgresso` | Onde o progresso kids é salvo (`b2m-kids-progresso-v1`). |
| `menu` | Itens do topo (`id`, `texto`, `arquivo` a partir de `kids/`). |
| `selo`, `nomeDoSite` | Selinho “kids” no logo e nome nas abas/leitores de tela. |
| `faixa` | Faixa de Natal (`emoji`, `texto`, `link`, `textoLink`). `false` esconde. |
| `rodape` | `alerta`, `paragrafos` (`{nome}` vira quem deu), `links`, `fino`. |
| `ouvir` | `true` liga os botões 🔊 Ouvir. |
| `textos` | Frases do motor (quiz, concluir, painel, glossário). Veja a lista `TEXTOS` no `js/app.js`. `{xp}`, `{pct}`... são preenchidos sozinhos; `**assim**` vira negrito. |

Para o JS: `B2M.ehKids()`, `B2M.podeOuvir()`, `B2M.ouvir('texto')`, `B2M.pararDeOuvir()`.

## 8. Antes de entregar

Abra a página com dois cliques: sem erros no console (F12), nada passando da tela no
celular (360 px), claro e escuro legíveis, e nenhum texto pedindo para a criança mexer nas
palavras.

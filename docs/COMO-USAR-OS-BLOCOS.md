# Como usar os blocos do site

Guia curto para editar ou criar páginas com um editor de texto comum
(Bloco de Notas, VS Code, TextEdit em "texto simples"). Não precisa instalar nada.

- **Ver o site:** dê dois cliques em `index.html`. Para publicar, arraste a pasta
  `site` inteira para o Netlify Drop (ou Cloudflare Pages / GitHub Pages).
- **Depois de editar:** salve e recarregue a página no navegador (F5).

## 1. Onde fica cada coisa

| Arquivo | Para que serve |
| --- | --- |
| `index.html`, `jornada.html`, `presente.html`, `sobre.html`... | Páginas. Edite os textos entre as tags. |
| `missoes/_modelo.html` | Modelo de missão. Copie para `missoes/SLUG.html`. |
| `estilo.css` | Cores, fontes e o visual de todos os blocos. |
| `js/dados.js` | Lista de missões, regras de ouro, níveis, conquistas, XP do quiz, IPCA. |
| `js/quizzes.js` | Perguntas dos quizzes (uma lista por missão). |
| `js/glossario-dados.js`, `js/golpes-dados.js`, `js/recursos-dados.js` | Glossário, golpes e recursos. |
| `js/app.js` | O "motor": topo, rodapé, tema, progresso, quiz. No topo dele: `MODO_NATAL` e `NOME_DE_QUEM_DEU`. |
| `js/ferramentas.js` | As ferramentas interativas (calculadoras, joguinhos). |

**Slug** é o "nome de arquivo" de uma missão, sem acento e com hífen:
`seu-presente`, `dinheiro`, `bitcoin`, `como-funciona`, `chaves-e-carteiras`,
`enviar-e-receber`, `comprar-e-vender`, `golpes`, `independencia`, `continue-estudando`.
A missão `bitcoin` mora em `missoes/bitcoin.html`.

## 2. Regras de ouro do código (para o site abrir com dois cliques)

1. **Links sempre relativos e sempre para um arquivo `.html`:**
   `missoes/bitcoin.html`, `../index.html`, `glossario.html#seed`.
   Nunca `/jornada/`, nunca uma pasta sozinha, nunca começando com `/`.
2. **Scripts só assim:** `<script src="js/app.js"></script>`. Nada de `type="module"`,
   `import`, `export` ou `fetch()` de arquivos do site.
3. **Nada externo** (sem fontes do Google, sem CDN). A única exceção é o preço do
   bitcoin, que o `js/ferramentas.js` busca no CoinGecko.
4. **Nunca crie um campo que aceite as 12 palavras.** Nem "para testar".
5. Textos em português do Brasil, com acentos. Use “aspas curvas” nos textos.

## 3. Esqueleto de uma página

### Página na raiz (ex.: `ferramentas.html`)

```html
<!doctype html>
<!-- NOME DA PÁGINA: diga aqui, em uma frase, o que dá para editar nela. -->
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Título da página · btc2myfamily</title>
  <meta name="description" content="Uma frase sobre a página.">
  <meta name="theme-color" content="#fffaf3" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0f0b1d" media="(prefers-color-scheme: dark)">
  <link rel="icon" href="img/favicon.ico" sizes="any">
  <link rel="icon" href="img/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="img/apple-touch-icon.png">
  <link rel="stylesheet" href="estilo.css">
  <script>/* tema claro/escuro antes de desenhar (evita piscar). Não precisa mexer. */try{var t=localStorage.getItem('b2m-tema');if(t==='escuro'||(t!=='claro'&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}</script>
</head>
<body data-raiz="">
  <a class="pular" href="#conteudo">Pular para o conteúdo</a>
  <div id="cabecalho"></div>

  <main id="conteudo" tabindex="-1">
    <header class="cabeca-pagina">
      <div class="conteiner">
        <p class="sobretitulo">Um rótulo curto</p>
        <h1>Título da página</h1>
        <p class="intro">Uma ou duas frases de introdução.</p>
      </div>
    </header>
    <section class="secao" aria-labelledby="titulo-secao">
      <div class="conteiner">
        <h2 id="titulo-secao">Uma seção</h2>
        <p>Texto.</p>
      </div>
    </section>
  </main>

  <div id="rodape"></div>
  <script src="js/dados.js"></script>
  <script src="js/ferramentas.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
```

### Página numa subpasta (`missoes/` ou `ferramentas/`)

Igual, mas **com `../` na frente de tudo** que aponta para fora da pasta:
`href="../estilo.css"`, `href="../img/favicon.svg"`, `src="../js/app.js"`,
links `href="../glossario.html"` e **`<body data-raiz="../">`**.
Para missões, use o arquivo pronto `missoes/_modelo.html`.

### Atributos do `<body>`

| Atributo | Para quê |
| --- | --- |
| `data-raiz=""` ou `data-raiz="../"` | **Obrigatório.** Diz onde fica a raiz do site, para o menu e os links montados pelo JS funcionarem. |
| `data-missao="bitcoin"` | Só nas páginas de missão: liga o topo, o índice e os links anterior/próxima. |
| `data-pagina="presente"` | Só no `presente.html` (dá a conquista "Presente aberto"). |
| `data-menu="ferramentas"` | Opcional: força qual item do menu fica marcado (`inicio`, `jornada`, `ferramentas`, `glossario`, `progresso`). Normalmente é automático. |

### Ordem dos scripts (sempre no fim do `<body>`, nesta ordem)

```html
<script src="js/dados.js"></script>          <!-- sempre, primeiro -->
<script src="js/quizzes.js"></script>        <!-- páginas com quiz (missões) e progresso.html -->
<script src="js/glossario-dados.js"></script> <!-- só se a página usar o glossário -->
<script src="js/golpes-dados.js"></script>   <!-- só se a página usar o jogo de golpes -->
<script src="js/recursos-dados.js"></script> <!-- só se a página usar a lista de recursos -->
<script src="js/ferramentas.js"></script>    <!-- sempre (pode estar vazio) -->
<script src="js/app.js"></script>            <!-- sempre, por ÚLTIMO -->
```

(Em `missoes/`, troque `js/` por `../js/`.)

## 4. Blocos de texto (é só copiar e colar)

Dentro das missões, o texto fica em `<article class="texto"> ... </article>`, que já
deixa títulos, parágrafos, listas, citações, tabelas e links bonitos sozinhos.
Use `<h2>` para seções (elas viram o índice "Nesta missão") e `<h3>` para subtítulos.
Emoji em título vai assim: `<h2><span aria-hidden="true">🔑</span> Chaves</h2>`.

### Avisos (5 tipos)

```html
<div class="aviso aviso-dica">
  <p class="aviso-titulo">Título do aviso</p>
  <p>Texto do aviso. Pode ter <strong>negrito</strong>, links e listas.</p>
</div>
```

Troque `aviso-dica` (💡) por `aviso-cuidado` (⚠️), `aviso-curiosidade` (🤓),
`aviso-importante` (📌) ou `aviso-exemplo` (📝). O emoji aparece sozinho.

### Passo a passo (números redondos e linha pontilhada)

```html
<ol class="passos">
  <li><strong>Título do passo</strong> Explicação do passo.</li>
  <li><strong>Outro passo</strong> Mais uma explicação.</li>
</ol>
```

### Números em destaque

```html
<ul class="numeros">
  <li><strong>21 milhões</strong> é o máximo de bitcoins que vão existir</li>
  <li class="verde"><strong>+ de 20 mi</strong> já existem<small>fim de 2026</small></li>
  <li class="azul"><strong>~2140</strong> últimos sats criados</li>
</ul>
```

Cores da faixa de cima: laranja (padrão), `verde`, `azul`, `vermelho`.

### Tabela (rola de lado no celular, se precisar)

```html
<div class="tabela">
  <table>
    <caption>Do que a tabela fala</caption>
    <thead><tr><th scope="col">Coluna 1</th><th scope="col">Coluna 2</th></tr></thead>
    <tbody>
      <tr><td>Valor</td><td>Valor</td></tr>
    </tbody>
  </table>
</div>
```

### Resumo rápido (topo da missão)

```html
<div class="resumo-rapido">
  <p class="resumo-titulo"><span aria-hidden="true">⚡</span> Resumo rápido</p>
  <ul><li>Ideia 1.</li><li>Ideia 2.</li></ul>
</div>
```

### Pergunta que abre e fecha

```html
<details class="pergunta">
  <summary>A pergunta?</summary>
  <p>A resposta.</p>
</details>
```

### Listas com ✓ e ✗

```html
<ul class="lista-sim"><li>Coisa boa</li></ul>
<ul class="lista-nao"><li>Coisa a evitar</li></ul>
```

### Cartões, grades, botões e selos

```html
<div class="grade-3">                     <!-- ou grade-2: colunas que viram 1 no celular -->
  <div class="cartao">
    <span class="cartao-icone" aria-hidden="true">🧮</span>
    <h3>Título</h3>
    <p>Texto.</p>
  </div>
  <!-- cartão inteiro clicável: -->
  <div class="cartao cartao-link">
    <h3><a class="esticado" href="ferramentas.html">Título com link</a></h3>
    <p>Texto.</p>
  </div>
</div>

<div class="acoes">
  <a class="botao" href="missoes/seu-presente.html">Botão principal <span aria-hidden="true">→</span></a>
  <a class="botao botao-secundario" href="glossario.html">Botão secundário</a>
</div>
<!-- Outras: botao-grande, botao-pequeno, botao-escuro, botao-perigo -->

<span class="selo">Selo</span> <span class="selo selo-laranja">Laranja</span> <span class="selo selo-verde">✓ Verde</span>
```

Também existem: `caixa-aviso` (caixinha tracejada), `alerta-forte` (alerta vermelho grande),
`campo` (rótulo + campo de formulário), `barra` + `barra-preenchida` (barra de progresso),
`sr-only` (texto só para leitores de tela).

## 5. Blocos automáticos (o `js/app.js` preenche)

Coloque a `<div>` vazia no lugar certo e pronto:

| Bloco | O que aparece |
| --- | --- |
| `<div data-missoes></div>` | Grade com as 10 missões (feita / próxima). |
| `<div data-quiz="bitcoin"></div>` | Quiz da missão, uma pergunta por vez, com correção e XP. |
| `<div data-concluir="bitcoin"></div>` | Botão "Concluir missão". Fica travado até passar no quiz. |
| `<header data-missao-topo></header>` | Topo da missão (emoji, "Missão N de 10", título, tempo, XP). Precisa de `data-missao` no `<body>`. |
| `<nav class="indice" data-indice></nav>` | Índice "Nesta missão", feito com os `<h2>` do `<article class="texto">`. |
| `<nav class="missao-navegacao" data-navegacao-missao aria-label="Outras missões"></nav>` | Links "Missão anterior" e "Próxima missão". |
| `<div data-painel></div>` | Painel completo de "Meu progresso". |
| `<div data-glossario></div>` | Glossário com letras A–Z e busca (precisa de `js/glossario-dados.js`). |
| `<div data-niveis></div>` / `<div data-conquistas></div>` | Lista de níveis / de conquistas. |
| `<ol data-regras-de-ouro></ol>` | As 3 regras de ouro, do jeito que estão em `js/dados.js`. |
| `<span data-nome-presenteador></span>` | O nome de quem deu o presente (`NOME_DE_QUEM_DEU`). |
| `<span data-total="missoes"></span>` | Números calculados: `missoes`, `minutos`, `xp-maximo`, `xp-missoes`, `quizzes`, `xp-quiz-passou`, `xp-quiz-perfeito`. |
| `<div data-ferramenta="calculadora-sats"></div>` | Uma ferramenta interativa (preenchida pelo `js/ferramentas.js`). Se o nome não existir, o espaço some. |

## 6. Progresso, XP e conquistas

- Fica no navegador (`localStorage`, chave `b2m-progresso-v1`). Sem login, sem servidor.
- XP = XP de cada missão concluída + 50 por quiz aprovado + 25 se gabaritou
  (valores em `js/dados.js`: `xp` de cada missão e `B2M_XP_QUIZ`).
- Níveis e conquistas: textos em `js/dados.js`; as regras ficam em `js/app.js`
  (procure "Regras das conquistas").
- Abrindo com dois cliques (`file://`), alguns navegadores (Firefox, Safari) podem não
  guardar o progresso entre páginas. Online (Netlify etc.) funciona em todos.

## 7. Para quem programa as ferramentas (`js/ferramentas.js`)

O `ferramentas.js` carrega **antes** do `app.js`. Então use `window.B2M` só depois que a
página terminar de carregar:

```js
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-ferramenta="calculadora-sats"]').forEach(function (el) {
    el.innerHTML = '<div class="cartao">...</div>';
    // B2M.toast('Mensagem curta');          aviso flutuante
    // B2M.celebrar();                       confete (respeita "reduzir movimento")
    // B2M.url('glossario.html')             link certo a partir de qualquer pasta
    // B2M.formatarNumero(1234567)           "1.234.567"
    // B2M.escapar(texto)                    protege texto antes de pôr em innerHTML
    // B2M.progresso(), B2M.xp(), B2M.nivel(), B2M.missao('bitcoin'), B2M.missoes()
    // B2M.concluirMissao('bitcoin'), B2M.registrarQuiz('bitcoin', acertos, total)
  });
});
```

Ferramentas sempre com `<label>` em cada campo, botões de verdade (`<button>`), texto
alternativo para gráficos e sem depender só de cor.

## 8. Modo Natal e nome

No topo de `js/app.js`:

```js
var MODO_NATAL = true; // mude para false em janeiro
var NOME_DE_QUEM_DEU = 'Nuan';
```

## 9. Página 404

`404.html` funciona em qualquer endereço errado: online, um pequeno script coloca
`<base href="/">` para os links apontarem para a raiz. Se o site morar numa subpasta,
mude `RAIZ_DO_SITE` dentro do `404.html` (no GitHub Pages "de projeto" é automático).

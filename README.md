# btc2myfamily: o site da família (versão simples)

O site é só uma pasta de arquivos: **`site/`**. Não precisa instalar nada, não tem servidor,
não tem banco de dados, não tem senha. Funciona no computador e na internet do mesmo jeito.

---

## 1. Ver o site agora (1 minuto)

1. Abra a pasta `site/`.
2. Dê **dois cliques em `index.html`**. Pronto: o site abre no navegador.

Dica: no duplo clique, use **Chrome ou Edge**. No Firefox e no Safari o progresso às vezes não
passa de uma página para outra quando o site está aberto direto do computador. Depois de
publicado (passo 3), funciona em qualquer navegador e celular.

---

## 2. Editar (só precisa de um editor de texto: Bloco de Notas, TextEdit ou VS Code)

| Quero mudar...                                   | Abra o arquivo                                         |
|--------------------------------------------------|--------------------------------------------------------|
| O texto de uma missão                            | `site/missoes/<nome-da-missão>.html`                   |
| As perguntas e respostas dos quizzes             | `site/js/quizzes.js`                                   |
| Títulos, XP, níveis, conquistas e as 3 regras    | `site/js/dados.js`                                     |
| O glossário                                      | `site/js/glossario-dados.js`                           |
| O jogo "Golpe ou não?"                           | `site/js/golpes-dados.js`                              |
| Livros, sites e podcasts recomendados            | `site/js/recursos-dados.js`                            |
| Cores e fontes                                   | o topo de `site/estilo.css`                            |
| O nome de quem deu o presente e a faixa de Natal | o topo de `site/js/app.js` (`NOME_DE_QUEM_DEU`, `MODO_NATAL`) |
| As outras páginas (início, presente, sobre...)   | `site/index.html`, `site/presente.html`, `site/sobre.html`... |
| Os cartões de boas-vindas                        | `site/imprimir/cartao-boas-vindas.html`                |

Cada arquivo tem, logo no começo, um comentário em português dizendo o que dá para mudar ali.
Para coisas mais avançadas (criar uma missão nova, pôr uma ferramenta numa página), veja
`docs/COMO-USAR-OS-BLOCOS.md` e copie `site/missoes/_modelo.html`.

**A regra de ouro da edição: salve o arquivo e recarregue a página (F5).**

> ⚠️ **Cuidado nos arquivos `.js`:** mexa só no texto **entre as aspas**. Não apague vírgulas,
> aspas, colchetes `[ ]` nem chaves `{ }`. Se quiser usar aspas dentro de um texto, use as
> curvas “assim”. Se a página ficar em branco ou sem o conteúdo depois de editar, é quase
> sempre uma vírgula ou aspa que sumiu: desfaça (Ctrl+Z), salve e tente de novo.
> Antes de mexer muito, faça uma cópia da pasta `site/`.

Em janeiro, troque `MODO_NATAL = true` por `false` no topo de `site/js/app.js`.

---

## 3. Publicar de graça em 5 minutos

### Opção A: Netlify Drop (a mais fácil)

1. Entre em **https://app.netlify.com/drop**.
2. **Arraste a pasta `site`** inteira para a página. Em segundos o site está no ar, num
   endereço tipo `algum-nome.netlify.app`.
3. **Crie a conta grátis** (pode ser com o Google ou o GitHub) e clique para guardar o site
   na sua conta. Sem conta, o site é apagado depois de pouco tempo.
4. Domínio próprio: no painel do site, **Domain management → Add a domain** →
   digite `btc2myfamily.io` e siga as instruções de DNS que aparecem (você copia 1 ou 2
   linhas para o lugar onde comprou o domínio). O **HTTPS (cadeado) é automático**; pode levar
   alguns minutos ou algumas horas para o domínio "pegar".

**Para atualizar** depois de editar: no painel do site, vá em **Deploys** e arraste a pasta
`site` de novo para a área "drag and drop". Ela substitui a versão antiga.

### Opção B: Cloudflare Pages

1. Crie uma conta grátis em https://dash.cloudflare.com.
2. **Workers & Pages → Create → Pages → Upload assets**.
3. Dê um nome ao projeto, arraste a pasta `site` e clique em **Deploy**.
4. Domínio próprio: no projeto, **Custom domains → Set up a custom domain**.
5. Para atualizar: **Create deployment** no mesmo projeto e arraste a pasta de novo.

> Se o site ficar num endereço diferente de `https://btc2myfamily.io` (por exemplo
> `algum-nome.netlify.app`), troque o QR code e o `ENDERECO_DO_SITE` no topo de
> `site/imprimir/cartao-boas-vindas.html` **antes de imprimir** os cartões.

---

## 4. Imprimir os cartões de boas-vindas

1. Abra `site/imprimir/cartao-boas-vindas.html` (dois cliques).
2. Clique em **"Para:"** em cada cartão e digite o nome (ou edite a lista `NOMES` no topo do arquivo).
3. **Ctrl+P** (no Mac, Cmd+P): papel **A4**, retrato, escala **100%**, e **desmarque
   "Cabeçalhos e rodapés"**. Saem 2 cartões por folha; corte na linha tracejada.
4. Teste o QR code com a câmera do celular antes de imprimir todos.

O cartão de boas-vindas **não tem nada secreto**: nome, as 3 regras de ouro e o QR code do
site. As 12 palavras ficam só no cartão-cofre.

---

## 5. Versão kids (6 a 14 anos)

Fica dentro da mesma pasta, em **`site/kids/`**, e vai junto quando você arrasta a pasta `site`
(não precisa fazer nada a mais). Depois de publicado, o endereço é **https://btc2myfamily.io/kids/**.
Para ver agora: dois cliques em `site/kids/index.html`. São as mesmas 10 missões, com quizzes,
XP, níveis e conquistas, mas com linguagem para crianças, o mascote Bitinho e o botão
"🔊 Ouvir". O progresso kids é guardado separado do progresso dos adultos: no mesmo aparelho,
um não mexe no outro. O menu dos adultos tem o link **Kids**.

| Quero mudar na versão kids...                         | Abra o arquivo                                      |
|-------------------------------------------------------|-----------------------------------------------------|
| O texto de uma missão                                 | `site/kids/missoes/<nome-da-missão>.html`           |
| As perguntas e respostas dos quizzes                  | `site/kids/js/quizzes.js` (um bloco por missão)     |
| Títulos, XP, níveis, conquistas, menu e as 3 regras   | `site/kids/js/dados.js`                             |
| Glossário, jogo "Golpe ou não?" e recursos            | `site/kids/js/glossario-dados.js`, `golpes-dados.js`, `recursos-dados.js` |
| Cores e tamanho da letra                              | `site/kids/kids.css`                                |
| A página para os pais                                 | `site/kids/pais.html`                               |

Guia dos blocos kids: `docs/COMO-USAR-KIDS.md` (para uma missão nova, copie
`site/kids/missoes/_modelo.html`).

- **Botão "🔊 Ouvir"**: lê o texto em voz alta com a voz do próprio aparelho, para quem ainda
  está aprendendo a ler. Ele só aparece se o celular ou computador tiver uma **voz em
  português**. Se não aparecer, instale uma voz em português nas configurações de idioma/fala
  do aparelho, ou leia junto com a criança. Teste no aparelho de cada uma antes do Natal.
- **Cartões kids**: `site/imprimir/cartao-kids.html` (QR code para `btc2myfamily.io/kids/`).
  Imprime igual ao passo 4: edite a lista `NOMES` no topo, 2 cartões por folha. Não tem nada
  secreto. Para quem tem 15 anos ou mais, use o cartão dos adultos.
- **O envelope lacrado com as 12 palavras da criança fica com os pais ou responsáveis**, não
  com a criança. O site kids ensina exatamente isso: "o cofre é seu, mas o envelope fica
  guardado com seus pais". Veja a parte "Carteiras para crianças e adolescentes" em
  `docs/CERIMONIA.md`.

---

## 6. A cerimônia das carteiras

- Guia completo, passo a passo: **`docs/CERIMONIA.md`**.
- Ferramentas e materiais: pasta **`cerimonia/`**. Primeiro rode o teste do verificador:
  `python3 cerimonia/verificar_carteira.py teste` (deve dizer "Todos os testes passaram").
- Folhas para imprimir (cartão-cofre, folha de rolagem, checklist...): **`cerimonia/imprimir/`**.
  Elas **não** fazem parte do site e nunca devem ser publicadas.
- As folhas da cerimônia agora perguntam **"Quantas carteiras?"** na tela: digite o total
  (adultos + crianças) antes de imprimir.
- No Windows, se `python3` não existir, use `py cerimonia\verificar_carteira.py teste`.
- Cronograma do dia 22 ao 24: **`docs/PLANO-3-DIAS.md`** (já atualizado para esta versão do site).

---

## 7. Custos

| Item                         | Quanto                                              |
|------------------------------|-----------------------------------------------------|
| Domínio `btc2myfamily.io`    | ~US$ 32 no 1º ano, ~US$ 50 por ano na renovação     |
| Hospedagem (Netlify/Cloudflare) | R$ 0                                             |

Sem domínio próprio, o site funciona do mesmo jeito no endereço grátis `.netlify.app`.

---

## 8. Limitações (sendo honesto)

- **O progresso fica só no aparelho e no navegador da pessoa.** Trocou de celular, usou outro
  navegador ou limpou os dados de navegação: o progresso recomeça do zero. (O bitcoin não tem
  nada a ver com isso: ele está nas 12 palavras.)
- **Não tem ranking da família**: ninguém vê o progresso de ninguém.
- **As respostas dos quizzes estão no código** (`site/js/quizzes.js` e `site/kids/js/quizzes.js`). É um jogo educativo,
  não uma prova: quem quiser "colar", consegue.
- O preço do bitcoin ao vivo vem da CoinGecko. Sem internet, aparece "Indisponível agora" e o
  resto do site funciona normalmente.

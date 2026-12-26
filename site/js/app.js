/* =====================================================================
   APP.JS — o "motor" do site. Ele monta, em TODAS as páginas:
   o topo (menu), o rodapé, o tema claro/escuro, o progresso salvo
   no navegador, o quiz, o botão "Concluir missão", a grade de missões,
   o índice das missões, o glossário e o painel "Meu progresso".

   O QUE VOCÊ PODE EDITAR AQUI (só esta parte de CONFIGURAÇÃO, logo abaixo):
   - MODO_NATAL ........ true = mostra a faixa de Natal no topo.
   - NOME_DE_QUEM_DEU .. quem deu o presente (aparece em várias páginas).
   - MENU .............. os links do menu do topo.
   - EMOJIS_DO_PERFIL .. os emojis que cada pessoa pode escolher.
   Textos de missões, quizzes, níveis e conquistas ficam em js/dados.js
   e js/quizzes.js. O jeito de usar os blocos está em docs/COMO-USAR-OS-BLOCOS.md (fora da pasta site).

   VERSÃO KIDS (pasta kids/): usa ESTE MESMO arquivo. Ela muda menu, rodapé,
   textos, a chave do progresso e liga o botão "🔊 Ouvir" pelo objeto
   window.B2M_CONFIG, que fica em kids/js/dados.js. Sem B2M_CONFIG (site dos
   adultos), tudo funciona como sempre. Guia: docs/COMO-USAR-KIDS.md.
   ===================================================================== */

/* ------------------------- CONFIGURAÇÃO ------------------------- */
var MODO_NATAL = true; // mude para false em janeiro
var NOME_DE_QUEM_DEU = 'Nuan';
var MENU = [
  { id: 'inicio', texto: 'Início', arquivo: 'index.html' },
  { id: 'jornada', texto: 'Jornada', arquivo: 'jornada.html' },
  { id: 'ferramentas', texto: 'Ferramentas', arquivo: 'ferramentas.html' },
  { id: 'glossario', texto: 'Glossário', arquivo: 'glossario.html' },
  { id: 'progresso', texto: 'Meu progresso', arquivo: 'progresso.html' },
  { id: 'kids', texto: 'Kids', arquivo: 'kids/index.html' }
];
var EMOJIS_DO_PERFIL = ['🦊', '🐱', '🐶', '🐼', '🦁', '🐯', '🐸', '🐵', '🦉', '🐢', '🐙', '🦄',
  '🐝', '🦖', '🚀', '⭐', '🌻', '🍕', '⚽', '🎸', '🎮', '📚', '🎅', '🎄'];
/* ----------------- daqui para baixo é só código ----------------- */

(function () {
  'use strict';

  // Ajustes opcionais vindos de window.B2M_CONFIG (só a versão kids define).
  var CFG = (window.B2M_CONFIG && typeof window.B2M_CONFIG === 'object') ? window.B2M_CONFIG : {};
  var CHAVE_PROGRESSO = CFG.chaveProgresso || 'b2m-progresso-v1';
  var CHAVE_TEMA = 'b2m-tema';
  var MENU_DO_SITE = (CFG.menu && CFG.menu.length) ? CFG.menu : MENU;
  var NOME_DO_SITE = CFG.nomeDoSite || 'btc2myfamily';
  var EMOJIS_PERFIL = (CFG.emojisDoPerfil && CFG.emojisDoPerfil.length) ? CFG.emojisDoPerfil : EMOJIS_DO_PERFIL;
  var OUVIR_LIGADO = !!CFG.ouvir;
  var corpo = document.body;
  var RAIZ = corpo.getAttribute('data-raiz') || '';
  var MISSOES = (window.B2M_MISSOES || []).slice().sort(function (a, b) { return a.order - b.order; });
  var QUIZZES = window.B2M_QUIZZES || {};
  var NIVEIS = (window.B2M_NIVEIS || []).slice().sort(function (a, b) { return a.minXp - b.minXp; });
  var CONQUISTAS = window.B2M_CONQUISTAS || [];
  var XP_QUIZ = window.B2M_XP_QUIZ || { passou: 50, perfeito: 25 };
  var movimentoReduzido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ============================ utilidades ============================ */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function num(n) { return Number(n || 0).toLocaleString('pt-BR'); }
  function url(caminho) { return RAIZ + caminho; }
  function urlMissao(slug) { return RAIZ + 'missoes/' + slug + '.html'; }
  function acharMissao(slug) { for (var i = 0; i < MISSOES.length; i++) if (MISSOES[i].slug === slug) return MISSOES[i]; return null; }
  function acharConquista(id) { for (var i = 0; i < CONQUISTAS.length; i++) if (CONQUISTAS[i].id === id) return CONQUISTAS[i]; return null; }
  // tem quiz? Vale o "hasQuiz" de js/dados.js. Só na PRÓPRIA página da missão o quiz precisa
  // estar carregado (senão a missão ficaria travada para sempre). Assim dá para carregar
  // só o arquivo de quizzes nas missões (versão kids) ou nenhum (jornada, progresso).
  var SLUG_DA_PAGINA = corpo.getAttribute('data-missao') || '';
  function temQuiz(m) {
    return !!(m && m.hasQuiz && (!window.B2M_QUIZZES || QUIZZES[m.slug] || m.slug !== SLUG_DA_PAGINA));
  }
  function slugsComQuiz() { return MISSOES.filter(temQuiz).map(function (m) { return m.slug; }); }
  function dataCurta(iso) { var d = new Date(iso); return isNaN(d.getTime()) ? '' : d.toLocaleDateString('pt-BR'); }
  function semAcento(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  function paraId(t) { return semAcento(t).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'secao'; }
  var contadorId = 0;
  function novoId(prefixo) { contadorId += 1; return 'b2m-' + prefixo + '-' + contadorId; }
  function plural(n, um, varios) { return n === 1 ? um : varios; }

  /* Textos que a versão kids troca (B2M_CONFIG.textos). {xp}, {pct}... são preenchidos sozinhos. */
  var TEXTOS = {
    conquistaToast: 'Conquista desbloqueada: {emoji} {nome}!',
    conquistaLink: 'Ver minhas conquistas',
    migalhaJornada: 'Jornada',
    concluidaTitulo: 'Missão concluída!',
    concluidaTexto: 'Você concluiu esta missão em {data} e ganhou {xp} XP.',
    quaseTitulo: 'Quase lá!',
    quaseTexto: 'Para concluir esta missão e ganhar {xp} XP, passe no quiz acima (acerte pelo menos {pct}%).',
    irParaQuiz: 'Ir para o quiz',
    concluirTitulo: 'Terminou de ler?',
    concluirTexto: 'Marque a missão como concluída para ganhar o seu XP.',
    concluirBotao: 'Concluir missão (+{xp} XP)',
    concluirToast: 'Missão concluída! +{xp} XP',
    quizNaoEncontrado: 'Quiz não encontrado: confira o nome “{slug}” em js/quizzes.js.',
    quizSobretitulo: 'Hora do quiz',
    quizInfo: '{total} perguntas · passa quem acertar {pct}% ou mais · vale +{xp} XP (e +{xpPerfeito} XP se gabaritar)',
    quizMelhor: 'Seu melhor resultado até agora: {melhor} de {total}',
    quizEscolha: 'Escolha uma das respostas para continuar.',
    quizPerfeito: 'Gabaritou! Que orgulho!',
    quizPassou: 'Passou! Mandou bem!',
    quizQuase: 'Quase! Bora tentar de novo?',
    quizJaGanhou: 'Você já tinha ganhado o XP deste quiz. Refazer é sempre bom para fixar!',
    quizNaoPassou: 'Para passar, acerte pelo menos {pct}%. Releia a missão com calma e tente de novo: não tem limite de tentativas.',
    quizAgoraConclua: 'Agora conclua a missão lá embaixo para ganhar +{xp} XP ↓',
    quizDeNovo: 'Tentar de novo',
    quizToast: 'Quiz concluído: +{xp} XP!',
    painelVoce: 'Você',
    painelNivelMaximo: 'Nível máximo! Você é uma lenda. 👑',
    painelConquistasTexto: 'Cada selo mostra como ganhar. Os cinza ainda estão esperando por você.',
    painelPerfilTitulo: 'Seu nome e emoji',
    painelNomeRotulo: 'Como quer ser chamado(a)?',
    painelNomeDica: 'Pode ser apelido. Fica só neste aparelho.',
    painelOndeTitulo: 'Onde o seu progresso fica guardado?',
    painelOndeTexto: 'Só aqui, **neste navegador, neste aparelho**. Não tem login nem servidor: ninguém (nem {nome}) consegue ver o seu progresso. Se você trocar de celular, usar outro navegador ou limpar os dados de navegação, o progresso recomeça do zero. O seu bitcoin não tem nada a ver com isso: ele continua exatamente onde está.',
    painelApagarPergunta: 'Quer começar de novo?',
    painelApagarBotao: 'Apagar meu progresso',
    painelApagarTexto: 'Isso apaga missões, quizzes, XP, conquistas, nome e emoji deste aparelho.',
    painelApagarConfirmar: 'Apagar todo o seu progresso deste aparelho? Não dá para desfazer. (O seu bitcoin não é afetado.)',
    painelSalvoToast: 'Prontinho! Perfil salvo.',
    painelApagadoToast: 'Progresso apagado. Bora recomeçar!',
    glossarioBusca: 'Procurar um termo',
    glossarioExemplo: 'Ex.: seed, halving, taxa',
    glossarioVazio: 'Nenhum termo encontrado. Confira se a página carrega o arquivo js/glossario-dados.js.',
    ouvir: 'Ouvir',
    parar: 'Parar',
    pararRotulo: 'Parar a leitura'
  };
  if (CFG.textos) Object.keys(CFG.textos).forEach(function (k) { if (CFG.textos[k] != null) TEXTOS[k] = String(CFG.textos[k]); });
  // tr = texto puro (para toast, confirm, voz); tx = texto protegido para pôr em HTML (**assim** vira negrito)
  function tr(chave, vars) {
    return String(TEXTOS[chave] == null ? '' : TEXTOS[chave]).replace(/\{(\w+)\}/g, function (todo, nome) {
      return vars && vars[nome] != null ? String(vars[nome]) : todo;
    });
  }
  function tx(chave, vars) { return esc(tr(chave, vars)).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'); }

  /* =================== progresso (salvo no navegador) =================== */
  var memoria = null; // usado só se o navegador bloquear o localStorage
  function progressoVazio() { return { missoes: {}, quizzes: {}, conquistas: {}, nome: '', emoji: '' }; }
  function lerProgresso() {
    var salvo = null;
    try { var bruto = window.localStorage.getItem(CHAVE_PROGRESSO); if (bruto) salvo = JSON.parse(bruto); } catch (e) { salvo = null; }
    if (!salvo && memoria) salvo = memoria;
    var p = progressoVazio();
    if (salvo && typeof salvo === 'object') {
      Object.keys(p).forEach(function (k) {
        if (salvo[k] != null && typeof salvo[k] === typeof p[k] && !Array.isArray(salvo[k])) p[k] = salvo[k];
      });
    }
    return p;
  }
  function gravarProgresso(p) {
    memoria = p;
    try { window.localStorage.setItem(CHAVE_PROGRESSO, JSON.stringify(p)); } catch (e) { /* segue só na memória */ }
    try { document.dispatchEvent(new CustomEvent('b2m:progresso')); } catch (e) { /* navegador antigo */ }
  }
  function calcularXp(p) {
    p = p || lerProgresso();
    var xp = 0;
    MISSOES.forEach(function (m) { if (p.missoes[m.slug]) xp += m.xp || 0; });
    Object.keys(p.quizzes).forEach(function (slug) {
      var q = p.quizzes[slug];
      if (q && q.passou) xp += (XP_QUIZ.passou || 0) + (q.perfeito ? (XP_QUIZ.perfeito || 0) : 0);
    });
    return xp;
  }
  function xpMaximo() {
    var xp = 0;
    MISSOES.forEach(function (m) { xp += m.xp || 0; if (temQuiz(m)) xp += (XP_QUIZ.passou || 0) + (XP_QUIZ.perfeito || 0); });
    return xp;
  }
  function nivelDe(xp) {
    var atual = NIVEIS[0] || { id: 'novato', name: 'Novato', emoji: '🐣', minXp: 0 };
    var proximo = null;
    for (var i = 0; i < NIVEIS.length; i++) {
      if (xp >= NIVEIS[i].minXp) { atual = NIVEIS[i]; proximo = NIVEIS[i + 1] || null; }
    }
    var pct = proximo ? Math.max(0, Math.min(100, Math.round((xp - atual.minXp) * 100 / (proximo.minXp - atual.minXp)))) : 100;
    return { atual: atual, proximo: proximo, pct: pct, faltam: proximo ? proximo.minXp - xp : 0, xp: xp };
  }
  function ehNatal() { var d = new Date(); return d.getMonth() === 11 && (d.getDate() === 24 || d.getDate() === 25); }

  /* Regras das conquistas (os textos ficam em js/dados.js, B2M_CONQUISTAS). */
  function conquistasMerecidas(p, extra) {
    var ok = {};
    var feitas = p.missoes;
    if ((extra && extra.presente) || feitas['seu-presente']) ok['presente-aberto'] = true;
    if (feitas['seu-presente']) ok.guardiao = true;
    if (feitas.dinheiro) ok['cacador-de-inflacao'] = true;
    if (feitas['como-funciona']) ok.minerador = true;
    if (p.quizzes.golpes && p.quizzes.golpes.perfeito) ok['detector-de-golpes'] = true;
    var comQuiz = slugsComQuiz();
    if (comQuiz.length && comQuiz.every(function (s) { return p.quizzes[s] && p.quizzes[s].passou; })) ok.cdf = true;
    if (MISSOES.length && MISSOES.every(function (m) { return feitas[m.slug]; })) ok.soberano = true;
    if (extra && extra.atividade && ehNatal()) ok['noite-de-natal'] = true;
    return ok;
  }
  function conferirConquistas(extra) {
    var p = lerProgresso();
    var merece = conquistasMerecidas(p, extra);
    var novas = [];
    Object.keys(merece).forEach(function (id) {
      var c = acharConquista(id);
      if (c && !p.conquistas[id]) { p.conquistas[id] = new Date().toISOString(); novas.push(c); }
    });
    if (novas.length) {
      gravarProgresso(p);
      novas.forEach(function (c, i) {
        setTimeout(function () {
          toast(tr('conquistaToast', { emoji: c.emoji, nome: c.name }), { link: url('progresso.html'), textoLink: tr('conquistaLink') });
        }, 400 + i * 900);
      });
    }
    return novas;
  }

  function concluirMissao(slug) {
    var m = acharMissao(slug);
    if (!m) return 0;
    var p = lerProgresso();
    if (p.missoes[slug]) return 0;
    if (temQuiz(m) && !(p.quizzes[slug] && p.quizzes[slug].passou)) return 0; // precisa passar no quiz antes
    p.missoes[slug] = new Date().toISOString();
    gravarProgresso(p);
    conferirConquistas({ atividade: true });
    return m.xp || 0;
  }
  function registrarQuiz(slug, acertos, total) {
    var quiz = QUIZZES[slug];
    var minimo = (quiz && quiz.passPct) || 70;
    total = Number(total) || 0;
    acertos = Math.max(0, Math.min(Number(acertos) || 0, total));
    var passou = total > 0 && acertos * 100 >= minimo * total;
    var perfeito = total > 0 && acertos === total;
    var p = lerProgresso();
    var antes = p.quizzes[slug] || { melhor: 0, total: total, passou: false, perfeito: false, tentativas: 0 };
    var xpAntes = calcularXp(p);
    p.quizzes[slug] = {
      melhor: Math.max(antes.melhor || 0, acertos),
      total: total,
      passou: !!antes.passou || passou,
      perfeito: !!antes.perfeito || perfeito,
      tentativas: (antes.tentativas || 0) + 1
    };
    gravarProgresso(p);
    var xpGanho = calcularXp(p) - xpAntes;
    conferirConquistas({ atividade: true });
    return {
      acertos: acertos, total: total, pct: total ? Math.round(acertos * 100 / total) : 0, minimo: minimo,
      passou: passou, perfeito: perfeito, xpGanho: xpGanho, jaTinhaPassado: !!antes.passou
    };
  }
  function salvarPerfil(nome, emoji) {
    var p = lerProgresso();
    p.nome = String(nome || '').trim().slice(0, 40);
    p.emoji = String(emoji || '').slice(0, 8);
    gravarProgresso(p);
  }
  function apagarProgresso() {
    memoria = null;
    try { window.localStorage.removeItem(CHAVE_PROGRESSO); } catch (e) { /* nada */ }
    try { document.dispatchEvent(new CustomEvent('b2m:progresso')); } catch (e) { /* nada */ }
  }

  /* ===================== avisos flutuantes e confete ===================== */
  var areaToasts = document.createElement('div');
  areaToasts.className = 'toasts';
  areaToasts.setAttribute('role', 'status');
  areaToasts.setAttribute('aria-live', 'polite');
  corpo.appendChild(areaToasts);

  function toast(mensagem, opcoes) {
    opcoes = opcoes || {};
    var el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = '<p>' + esc(mensagem) +
      (opcoes.link ? ' <a href="' + esc(opcoes.link) + '">' + esc(opcoes.textoLink || 'Ver') + '</a>' : '') +
      '</p><button type="button" class="toast-fechar" aria-label="Fechar aviso">×</button>';
    areaToasts.appendChild(el);
    var timer = null;
    function fechar() {
      clearTimeout(timer);
      el.classList.add('saindo');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 260);
    }
    function agendar() { clearTimeout(timer); timer = setTimeout(fechar, opcoes.duracao || 7000); }
    el.querySelector('button').addEventListener('click', fechar);
    el.addEventListener('mouseenter', function () { clearTimeout(timer); });
    el.addEventListener('mouseleave', agendar);
    el.addEventListener('focusin', function () { clearTimeout(timer); });
    el.addEventListener('focusout', agendar);
    agendar();
  }

  function celebrar() {
    if (movimentoReduzido) return;
    var caixa = document.createElement('div');
    caixa.className = 'confete';
    caixa.setAttribute('aria-hidden', 'true');
    var cores = ['#f7931a', '#fca43d', '#e11d48', '#10b981', '#0ea5e9', '#ffdba8', '#8278b6'];
    for (var i = 0; i < 40; i++) {
      var s = document.createElement('span');
      s.style.left = (Math.random() * 100) + '%';
      s.style.background = cores[i % cores.length];
      s.style.animationDelay = (Math.random() * 0.4) + 's';
      s.style.setProperty('--x', Math.round((Math.random() * 2 - 1) * 160) + 'px');
      s.style.setProperty('--giro', Math.round(360 + Math.random() * 540) + 'deg');
      caixa.appendChild(s);
    }
    corpo.appendChild(caixa);
    setTimeout(function () { if (caixa.parentNode) caixa.parentNode.removeChild(caixa); }, 3200);
  }

  /* ================================ tema ================================ */
  function temaEscuroAtivo() { return document.documentElement.classList.contains('dark'); }
  function aplicarTema(escuro) {
    document.documentElement.classList.toggle('dark', escuro);
    $$('.botao-tema').forEach(function (b) {
      var rotulo = escuro ? 'Ativar modo claro' : 'Ativar modo escuro';
      b.setAttribute('aria-label', rotulo);
      b.setAttribute('title', rotulo);
    });
  }
  function temaSalvo() { try { return window.localStorage.getItem(CHAVE_TEMA); } catch (e) { return null; } }
  if (window.matchMedia) {
    var consultaEscuro = window.matchMedia('(prefers-color-scheme: dark)');
    var aoMudarSistema = function (e) { if (!temaSalvo()) aplicarTema(e.matches); };
    if (consultaEscuro.addEventListener) consultaEscuro.addEventListener('change', aoMudarSistema);
    else if (consultaEscuro.addListener) consultaEscuro.addListener(aoMudarSistema);
  }

  /* ========================= topo, menu e rodapé ========================= */
  var LOGO_SVG =
    '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
    '<circle cx="24" cy="28" r="18.5" fill="#F7931A"/>' +
    '<circle cx="24" cy="28" r="14.6" fill="none" stroke="#B45509" stroke-width="1.3" opacity=".35"/>' +
    '<g fill="none" stroke="#1B1530" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(-0.9 0.5)">' +
    '<path d="M19.4 20v15.4"/><path d="M19.4 20h6.3a3.85 3.85 0 0 1 0 7.7h-6.3"/>' +
    '<path d="M19.4 27.7h7.4a3.85 3.85 0 0 1 0 7.7h-7.4"/><path d="M22 16.8V20M25.8 16.8V20M22 35.4v3.2M25.8 35.4v3.2"/></g>' +
    '<g fill="#E11D48"><path d="M24 9.8C21.4 4.6 13.6 2.6 13.6 7.6c0 3.8 6 4.4 10.4 2.2z"/>' +
    '<path d="M24 9.8c2.6-5.2 10.4-7.2 10.4-2.2 0 3.8-6 4.4-10.4 2.2z"/><circle cx="24" cy="10" r="2.7" fill="#BE123C"/></g></svg>';
  var MARCA_HTML = LOGO_SVG + '<span><span class="marca-btc">btc</span><span class="marca-2">2</span>myfamily' +
    (CFG.selo ? ' <span class="marca-selo">' + esc(CFG.selo) + '</span>' : '') + '</span>';
  var MARCA_ROTULO = NOME_DO_SITE + ', página inicial';
  var ICONE_LUA = '<svg class="icone-lua" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  var ICONE_SOL = '<svg class="icone-sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  var ICONE_MENU = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';

  function paginaAtual() {
    var forcada = corpo.getAttribute('data-menu');
    if (forcada) return forcada;
    if (corpo.hasAttribute('data-missao')) return 'jornada';
    var caminho = decodeURIComponent(window.location.pathname || '');
    if (/\/missoes\//.test(caminho)) return 'jornada';
    if (/\/ferramentas\//.test(caminho)) return 'ferramentas';
    var arquivo = caminho.split('/').pop().replace(/\.html?$/, '') || 'index';
    for (var i = 0; i < MENU_DO_SITE.length; i++) {
      if (MENU_DO_SITE[i].arquivo.replace(/\.html$/, '') === arquivo) return MENU_DO_SITE[i].id;
    }
    return '';
  }

  function montarCabecalho() {
    var lugar = document.getElementById('cabecalho');
    if (!lugar) return;
    var atual = paginaAtual();
    var xp = calcularXp();
    var itens = MENU_DO_SITE.map(function (item) {
      var extra = (item.id === 'progresso' && xp > 0) ? ' <span class="menu-xp">' + num(xp) + ' XP</span>' : '';
      return '<li><a href="' + esc(url(item.arquivo)) + '"' + (item.id === atual ? ' aria-current="page"' : '') + '>' +
        esc(item.texto) + extra + '</a></li>';
    }).join('');
    var f = CFG.faixa || {};
    var faixa = (MODO_NATAL && CFG.faixa !== false)
      ? '<aside class="faixa-natal" aria-label="Recado de Natal"><p><span aria-hidden="true">' + esc(f.emoji || '🎄') + ' </span>' +
        esc(f.texto || 'Feliz Natal, família!') + ' <a href="' + esc(f.link ? url(f.link) : urlMissao('seu-presente')) + '">' +
        esc(f.textoLink || 'Comece pela missão do presente') + ' <span aria-hidden="true">→</span></a></p></aside>'
      : '';
    lugar.innerHTML = faixa +
      '<header class="topo"><div class="conteiner topo-linha">' +
      '<a class="marca" href="' + esc(url('index.html')) + '" aria-label="' + esc(MARCA_ROTULO) + '">' + MARCA_HTML + '</a>' +
      '<nav class="menu" id="menu-principal" aria-label="Menu principal"><ul>' + itens + '</ul></nav>' +
      '<button type="button" class="botao-icone botao-tema">' + ICONE_LUA + ICONE_SOL + '</button>' +
      '<button type="button" class="botao-icone botao-menu" aria-expanded="false" aria-controls="menu-principal">' +
      ICONE_MENU + '<span class="rotulo-menu">Menu</span><span class="sr-only"> do site</span></button>' +
      '</div></header>';

    var botaoMenu = $('.botao-menu', lugar);
    var menu = $('#menu-principal', lugar);
    function fecharMenu(devolverFoco) {
      menu.classList.remove('aberto');
      botaoMenu.setAttribute('aria-expanded', 'false');
      if (devolverFoco) botaoMenu.focus();
    }
    botaoMenu.addEventListener('click', function () {
      var abrir = !menu.classList.contains('aberto');
      menu.classList.toggle('aberto', abrir);
      botaoMenu.setAttribute('aria-expanded', abrir ? 'true' : 'false');
      if (abrir) { var primeiro = $('a', menu); if (primeiro) primeiro.focus(); }
    });
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.key === 'Esc') && menu.classList.contains('aberto')) fecharMenu(true);
    });
    document.addEventListener('click', function (e) {
      if (menu.classList.contains('aberto') && !menu.contains(e.target) && !botaoMenu.contains(e.target)) fecharMenu(false);
    });
    $('.botao-tema', lugar).addEventListener('click', function () {
      var escuro = !temaEscuroAtivo();
      try { window.localStorage.setItem(CHAVE_TEMA, escuro ? 'escuro' : 'claro'); } catch (e) { /* nada */ }
      aplicarTema(escuro);
    });
    aplicarTema(temaEscuroAtivo());
  }

  function atualizarXpDoMenu() {
    var link = $('#menu-principal a[href$="progresso.html"]');
    if (!link) return;
    var xp = calcularXp();
    var pill = $('.menu-xp', link);
    if (xp > 0) {
      if (!pill) { pill = document.createElement('span'); pill.className = 'menu-xp'; link.appendChild(document.createTextNode(' ')); link.appendChild(pill); }
      pill.textContent = num(xp) + ' XP';
    } else if (pill) { pill.parentNode.removeChild(pill); }
  }

  function montarRodape() {
    var lugar = document.getElementById('rodape');
    if (!lugar) return;
    var r = CFG.rodape || {};
    var paragrafos = r.paragrafos || [
      'Um presente de Natal com manual: feito com carinho por {nome} para toda a família.',
      'Sem login, sem anúncios, sem rastreadores. O seu progresso fica só no seu aparelho.'
    ];
    var links = r.links || [
      { texto: 'Jornada', arquivo: 'jornada.html' },
      { texto: 'Ferramentas', arquivo: 'ferramentas.html' },
      { texto: 'Glossário', arquivo: 'glossario.html' },
      { texto: 'Meu progresso', arquivo: 'progresso.html' },
      { texto: 'Sobre', arquivo: 'sobre.html' },
      { texto: 'Privacidade', arquivo: 'privacidade.html' },
      { texto: 'Versão kids (6 a 14 anos)', arquivo: 'kids/index.html' }
    ];
    lugar.innerHTML =
      '<footer class="rodape"><div class="conteiner">' +
      '<p class="rodape-alerta"><span aria-hidden="true">🛡️</span><strong>' +
      esc(r.alerta || 'Este site nunca vai pedir suas 12 palavras. Ninguém legítimo pede.') + '</strong></p>' +
      '<div class="rodape-grade">' +
      '<div><a class="marca" href="' + esc(url('index.html')) + '" aria-label="' + esc(MARCA_ROTULO) + '">' + MARCA_HTML + '</a>' +
      paragrafos.map(function (t) { return '<p>' + esc(String(t).replace(/\{nome\}/g, NOME_DE_QUEM_DEU)) + '</p>'; }).join('') + '</div>' +
      '<nav aria-label="Links do rodapé"><ul class="rodape-links">' +
      links.map(function (l) { return '<li><a href="' + esc(url(l.arquivo)) + '">' + esc(l.texto) + '</a></li>'; }).join('') +
      (r.imprimir === false ? '' : '<li><button type="button" class="botao-imprimir">Para imprimir</button></li>') +
      '</ul></nav></div>' +
      '<p class="rodape-fino">' + esc(r.fino || 'Todo este conteúdo é educativo, e não é recomendação de investimento. Bitcoin oscila muito: pense em anos, não em dias.') + '</p>' +
      '</div></footer>';
    var imprimir = $('.botao-imprimir', lugar);
    if (imprimir) imprimir.addEventListener('click', function () { window.print(); });
  }

  /* ========================= grade de missões ========================= */
  function proximaMissao(p) {
    for (var i = 0; i < MISSOES.length; i++) if (!p.missoes[MISSOES[i].slug]) return MISSOES[i];
    return null;
  }
  function renderGradeMissoes(el) {
    var p = lerProgresso();
    var prox = proximaMissao(p);
    var nivelTitulo = el.getAttribute('data-nivel-titulo') === '2' ? 'h2' : 'h3';
    el.innerHTML = '<ol class="grade-missoes">' + MISSOES.map(function (m, i) {
      var feita = !!p.missoes[m.slug];
      var ehProxima = !feita && prox && prox.slug === m.slug;
      var selo = feita ? '<span class="selo selo-verde">✓ Concluída</span>'
        : (ehProxima ? '<span class="selo selo-laranja">' + (i === 0 ? 'Comece aqui' : 'Próxima') + '</span>' : '');
      return '<li><div class="cartao cartao-link cartao-missao' + (feita ? ' feita' : '') + (ehProxima ? ' proxima' : '') + '">' +
        '<div class="cartao-missao-topo"><span class="missao-num">Missão ' + (i + 1) + '</span>' + selo + '</div>' +
        '<span class="cartao-missao-emoji" aria-hidden="true">' + esc(m.emoji) + '</span>' +
        '<' + nivelTitulo + '><a class="esticado" href="' + esc(urlMissao(m.slug)) + '">' + esc(m.title) + '</a></' + nivelTitulo + '>' +
        '<p>' + esc(m.summary) + '</p>' +
        '<div class="cartao-missao-meta"><span><span aria-hidden="true">⏱️ </span>' + m.durationMin + ' min</span>' +
        '<span><span aria-hidden="true">⭐ </span>' + num(m.xp) + ' XP</span>' +
        (temQuiz(m) ? '<span><span aria-hidden="true">🧠 </span>com quiz</span>' : '') + '</div>' +
        '</div></li>';
    }).join('') + '</ol>';
  }

  /* ===================== página de missão ===================== */
  function renderTopoMissao(el, m) {
    var i = MISSOES.indexOf(m);
    var feita = !!lerProgresso().missoes[m.slug];
    el.classList.add('missao-topo');
    el.innerHTML = '<div class="conteiner" style="max-width:48rem">' +
      '<nav class="migalhas" aria-label="Você está aqui"><ol>' +
      '<li><a href="' + esc(url('index.html')) + '">Início</a></li>' +
      '<li><a href="' + esc(url('jornada.html')) + '">' + tx('migalhaJornada') + '</a></li>' +
      '<li><span aria-current="page">Missão ' + (i + 1) + '</span></li></ol></nav>' +
      '<span class="missao-topo-emoji" aria-hidden="true">' + esc(m.emoji) + '</span>' +
      '<p class="sobretitulo">Missão ' + (i + 1) + ' de ' + MISSOES.length + '</p>' +
      '<h1>' + esc(m.title) + '</h1>' +
      '<p class="intro">' + esc(m.subtitle) + '</p>' +
      '<div class="missao-topo-meta"><span class="selo selo-branco"><span aria-hidden="true">⏱️</span> ' + m.durationMin + ' minutos</span>' +
      '<span class="selo selo-laranja"><span aria-hidden="true">⭐</span> ' + num(m.xp) + ' XP</span>' +
      (temQuiz(m) ? '<span class="selo selo-branco"><span aria-hidden="true">🧠</span> Quiz no final</span>' : '') +
      (feita ? '<span class="selo selo-verde">✓ Você já concluiu</span>' : '') + '</div></div>';
  }
  function renderNavegacaoMissao(el, m) {
    var i = MISSOES.indexOf(m);
    var ant = MISSOES[i - 1];
    var prox = MISSOES[i + 1];
    var html = '';
    if (ant) html += '<a href="' + esc(urlMissao(ant.slug)) + '" rel="prev"><small>← Missão anterior</small>' + esc(ant.emoji) + ' ' + esc(ant.title) + '</a>';
    if (prox) html += '<a class="proxima-missao" href="' + esc(urlMissao(prox.slug)) + '" rel="next"><small>Próxima missão →</small>' + esc(prox.emoji) + ' ' + esc(prox.title) + '</a>';
    else html += '<a class="proxima-missao" href="' + esc(url('progresso.html')) + '"><small>Fim da jornada →</small>🏆 Ver meu progresso</a>';
    el.innerHTML = html;
  }
  function renderIndice(el) {
    var artigo = $('article.texto');
    if (!artigo) return;
    var titulos = $$('h2', artigo);
    if (titulos.length < 2) return;
    var usados = {};
    var itens = titulos.map(function (h) {
      if (!h.id) {
        var base = paraId(h.textContent);
        var id = base, n = 2;
        while (usados[id] || document.getElementById(id)) { id = base + '-' + n; n += 1; }
        h.id = id;
      }
      usados[h.id] = true;
      var copia = h.cloneNode(true); // tira os emojis decorativos (aria-hidden) do texto do link
      $$('[aria-hidden="true"]', copia).forEach(function (x) { x.parentNode.removeChild(x); });
      return '<li><a href="#' + esc(h.id) + '">' + esc(copia.textContent.trim()) + '</a></li>';
    }).join('');
    var idTitulo = novoId('indice');
    el.setAttribute('aria-labelledby', idTitulo);
    el.innerHTML = '<h2 id="' + idTitulo + '">Nesta missão</h2><ol>' + itens + '</ol>';
  }

  /* ========================= botão Concluir missão ========================= */
  function renderConcluir(el) {
    var slug = el.getAttribute('data-concluir');
    var m = acharMissao(slug);
    if (!m) { el.innerHTML = ''; return; }
    var p = lerProgresso();
    var i = MISSOES.indexOf(m);
    var prox = MISSOES[i + 1];
    var precisaQuiz = temQuiz(m) && !(p.quizzes[slug] && p.quizzes[slug].passou);
    var html;
    if (p.missoes[slug]) {
      html = '<div class="concluir feita"><span class="concluir-icone" aria-hidden="true">🏅</span>' +
        '<h2>' + tx('concluidaTitulo') + '</h2><p>' + tx('concluidaTexto', { data: dataCurta(p.missoes[slug]), xp: num(m.xp) }) + '</p>' +
        '<div class="acoes">' + (prox
          ? '<a class="botao" href="' + esc(urlMissao(prox.slug)) + '">Próxima: ' + esc(prox.emoji) + ' ' + esc(prox.title) + ' <span aria-hidden="true">→</span></a>'
          : '<a class="botao" href="' + esc(url('progresso.html')) + '">Ver meu progresso <span aria-hidden="true">→</span></a>') +
        '</div></div>';
    } else if (precisaQuiz) {
      html = '<div class="concluir"><span class="concluir-icone" aria-hidden="true">🔒</span>' +
        '<h2>' + tx('quaseTitulo') + '</h2><p>' + tx('quaseTexto', { xp: num(m.xp), pct: (QUIZZES[slug] && QUIZZES[slug].passPct) || 70 }) + '</p>' +
        '<div class="acoes"><a class="botao botao-secundario" href="#quiz-' + esc(slug) + '">' + tx('irParaQuiz') + ' <span aria-hidden="true">↑</span></a></div></div>';
    } else {
      html = '<div class="concluir"><span class="concluir-icone" aria-hidden="true">🎯</span>' +
        '<h2>' + tx('concluirTitulo') + '</h2><p>' + tx('concluirTexto') + '</p>' +
        '<div class="acoes"><button type="button" class="botao botao-grande botao-concluir">' + tx('concluirBotao', { xp: num(m.xp) }) + '</button></div></div>';
    }
    el.innerHTML = html;
    var botao = $('.botao-concluir', el);
    if (botao) {
      botao.addEventListener('click', function () {
        var ganho = concluirMissao(slug);
        if (ganho) { celebrar(); toast(tr('concluirToast', { xp: num(ganho) })); }
        renderConcluir(el);
        var titulo = $('h2', el);
        if (titulo) { titulo.setAttribute('tabindex', '-1'); titulo.focus(); }
      });
    }
  }

  /* ================================ QUIZ ================================ */
  function montarQuiz(el) {
    var slug = el.getAttribute('data-quiz');
    var quiz = QUIZZES[slug];
    if (!quiz || !quiz.questions || !quiz.questions.length) {
      el.innerHTML = '<p class="caixa-aviso">' + tx('quizNaoEncontrado', { slug: slug }) + '</p>';
      return;
    }
    var perguntas = quiz.questions;
    var total = perguntas.length;
    var respostas = {};
    var passo = 0;
    var idQuiz = 'quiz-' + slug;
    var idTitulo = novoId('quiz-titulo');

    function caixa(conteudo) {
      return '<section class="quiz" id="' + esc(idQuiz) + '" aria-labelledby="' + idTitulo + '">' + conteudo + '</section>';
    }
    function cabecalho() {
      var p = lerProgresso();
      var antes = p.quizzes[slug];
      return '<p class="sobretitulo">' + tx('quizSobretitulo') + '</p><h2 id="' + idTitulo + '">' + esc(quiz.title) + '</h2>' +
        '<p class="quiz-info">' + tx('quizInfo', { total: total, pct: quiz.passPct || 70, xp: num(XP_QUIZ.passou), xpPerfeito: num(XP_QUIZ.perfeito) }) + '</p>' +
        (antes && antes.tentativas ? '<p class="quiz-melhor">' + tx('quizMelhor', { melhor: antes.melhor, total: antes.total }) +
          (antes.passou ? ' (passou ✓)' : '') + '</p>' : '');
    }
    function desenharPergunta(focar) {
      var q = perguntas[passo];
      var pontos = perguntas.map(function (pq, i) {
        var cls = i === passo ? 'atual' : (respostas[pq.id] ? 'respondida' : '');
        return '<li class="' + cls + '"></li>';
      }).join('');
      var nome = novoId('resposta');
      var idLegenda = novoId('pergunta');
      var opcoes = q.options.map(function (o) {
        var marcada = respostas[q.id] === o.id ? ' checked' : '';
        return '<label class="quiz-opcao"><input type="radio" name="' + nome + '" value="' + esc(o.id) + '"' + marcada + '><span>' + esc(o.text) + '</span></label>';
      }).join('');
      var ultimo = passo === total - 1;
      var numero = passo + 1;
      if (botaoFalando && el.contains(botaoFalando)) pararLeitura();
      el.innerHTML = caixa(cabecalho() +
        '<ol class="quiz-pontos" aria-hidden="true">' + pontos + '</ol>' +
        '<p class="quiz-contador">Pergunta ' + (passo + 1) + ' de ' + total + '</p>' +
        '<form novalidate><fieldset><legend id="' + idLegenda + '" tabindex="-1">' + esc(q.prompt) + '</legend>' +
        '<div class="quiz-opcoes">' + opcoes + '</div></fieldset>' +
        '<p class="quiz-erro" role="alert"></p>' +
        '<div class="quiz-acoes">' +
        (passo > 0 ? '<button type="button" class="botao botao-secundario quiz-voltar"><span aria-hidden="true">←</span> Voltar</button>' : '') +
        '<button type="submit" class="botao">' + (ultimo ? 'Responder <span aria-hidden="true">✓</span>' : 'Próxima <span aria-hidden="true">→</span>') + '</button>' +
        '</div></form>');
      var form = $('form', el);
      adicionarBotaoOuvir(document.getElementById(idLegenda), 'afterend', 'a pergunta e as respostas', function () {
        return 'Pergunta ' + numero + ' de ' + total + '. ' + limparFala(q.prompt) + ' ' + q.options.map(function (o, i) {
          return (ORDINAIS[i] || 'Outra') + ' opção: ' + limparFala(o.text);
        }).join(' ');
      });
      form.addEventListener('change', function () { $('.quiz-erro', el).textContent = ''; });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var marcada = $('input:checked', form);
        if (!marcada) { $('.quiz-erro', el).textContent = tr('quizEscolha'); return; }
        respostas[q.id] = marcada.value;
        if (ultimo) { mostrarResultado(); } else { passo += 1; desenharPergunta(true); }
      });
      var voltar = $('.quiz-voltar', el);
      if (voltar) voltar.addEventListener('click', function () {
        var marcada = $('input:checked', form);
        if (marcada) respostas[q.id] = marcada.value;
        passo -= 1; desenharPergunta(true);
      });
      if (focar) document.getElementById(idLegenda).focus();
    }
    function mostrarResultado() {
      var acertos = perguntas.filter(function (q) { return respostas[q.id] === q.correctOptionId; }).length;
      var r = registrarQuiz(slug, acertos, total);
      var emoji = r.perfeito ? '🏆' : (r.passou ? '🎉' : '💪');
      var titulo = tx(r.perfeito ? 'quizPerfeito' : (r.passou ? 'quizPassou' : 'quizQuase'));
      var xpTexto;
      if (r.xpGanho > 0) xpTexto = '<p class="quiz-xp">+' + num(r.xpGanho) + ' XP</p>';
      else if (r.passou || r.jaTinhaPassado) xpTexto = '<p>' + tx('quizJaGanhou') + '</p>';
      else xpTexto = '<p>' + tx('quizNaoPassou', { pct: r.minimo }) + '</p>';
      var revisao = perguntas.map(function (q, i) {
        var escolhida = respostas[q.id];
        var certa = null, sua = null;
        q.options.forEach(function (o) { if (o.id === q.correctOptionId) certa = o; if (o.id === escolhida) sua = o; });
        var acertou = escolhida === q.correctOptionId;
        return '<li class="' + (acertou ? 'acertou' : 'errou') + '"><h3>' + (i + 1) + '. ' + esc(q.prompt) + '</h3>' +
          (acertou
            ? '<p class="certo"><span class="quiz-marca" aria-hidden="true">✓ </span><strong>Você acertou:</strong> ' + esc(certa && certa.text) + '</p>'
            : '<p class="errado"><span class="quiz-marca" aria-hidden="true">✗ </span><strong>Sua resposta:</strong> ' + esc(sua ? sua.text : '(sem resposta)') + '</p>' +
              '<p class="certo"><span class="quiz-marca" aria-hidden="true">✓ </span><strong>Resposta certa:</strong> ' + esc(certa && certa.text) + '</p>') +
          '<p class="quiz-explicacao">' + esc(q.explanation) + '</p></li>';
      }).join('');
      var m = acharMissao(slug);
      var p = lerProgresso();
      var dicaConcluir = (r.passou && m && !p.missoes[slug] && $('[data-concluir="' + slug + '"]'))
        ? '<p><a href="#concluir-' + esc(slug) + '">' + tx('quizAgoraConclua', { xp: num(m.xp) }) + '</a></p>' : '';
      var idPlacar = novoId('placar');
      if (botaoFalando && el.contains(botaoFalando)) pararLeitura();
      el.innerHTML = caixa('<p class="sobretitulo">Resultado do quiz</p>' +
        '<div class="quiz-placar"><span class="quiz-placar-emoji' + (r.passou && !movimentoReduzido ? ' pulinho' : '') + '" aria-hidden="true">' + emoji + '</span>' +
        '<h2 id="' + idTitulo + '" tabindex="-1">' + titulo + '</h2>' +
        '<p class="quiz-nota" id="' + idPlacar + '">' + r.acertos + ' <small>de ' + r.total + ' (' + r.pct + '%)</small></p>' +
        xpTexto + dicaConcluir +
        '<div class="acoes centro"><button type="button" class="botao botao-secundario quiz-de-novo">' + tx('quizDeNovo') + ' <span aria-hidden="true">↻</span></button></div></div>' +
        '<h3 class="sr-only">Correção de cada pergunta</h3><ol class="quiz-revisao lista-limpa">' + revisao + '</ol>');
      adicionarBotaoOuvir(document.getElementById(idTitulo), 'afterend', 'o resultado e a correção', function () {
        return textoParaFala($('.quiz-placar', el)) + ' ' + textoParaFala($('.quiz-revisao', el));
      });
      $('.quiz-de-novo', el).addEventListener('click', function () { respostas = {}; passo = 0; desenharPergunta(true); });
      document.getElementById(idTitulo).focus();
      if (r.passou) celebrar();
      if (r.xpGanho > 0) toast(tr('quizToast', { xp: num(r.xpGanho) }));
    }
    desenharPergunta(false);
  }

  /* ========================= níveis e conquistas ========================= */
  function htmlConquistas(p, comEstado) {
    return '<ul class="grade-conquistas">' + CONQUISTAS.map(function (c) {
      var ganha = comEstado && p.conquistas[c.id];
      var estado = comEstado
        ? (ganha ? '<p class="conquista-estado">✓ Conquistada em ' + esc(dataCurta(p.conquistas[c.id])) + '</p>'
          : '<p class="conquista-estado"><span aria-hidden="true">🔒 </span>Ainda não</p>')
        : '';
      return '<li class="conquista' + (comEstado ? (ganha ? ' ganha' : ' bloqueada') : ' ganha') + '">' +
        '<span class="conquista-emoji" aria-hidden="true">' + esc(c.emoji) + '</span>' +
        '<div><h3>' + esc(c.name) + '</h3><p>' + esc(c.description) + '</p>' + estado + '</div></li>';
    }).join('') + '</ul>';
  }
  function htmlNiveis(nivelAtualId) {
    return '<ol class="lista-niveis">' + NIVEIS.map(function (n) {
      var atual = n.id === nivelAtualId;
      return '<li' + (atual ? ' class="atual"' : '') + '><span class="nivel-emoji" aria-hidden="true">' + esc(n.emoji) + '</span>' +
        '<span>' + esc(n.name) + (atual ? '<span class="selo selo-laranja">você está aqui</span>' : '') +
        '<span class="nivel-xp">' + (n.minXp === 0 ? 'nível inicial' : 'a partir de ' + num(n.minXp) + ' XP') + '</span></span></li>';
    }).join('') + '</ol>';
  }

  /* ========================= painel "Meu progresso" ========================= */
  function renderPainel(el) {
    var p = lerProgresso();
    var xp = calcularXp(p);
    var nv = nivelDe(xp);
    var feitas = MISSOES.filter(function (m) { return p.missoes[m.slug]; }).length;
    var comQuiz = slugsComQuiz();
    var quizzesOk = comQuiz.filter(function (s) { return p.quizzes[s] && p.quizzes[s].passou; }).length;
    var ganhas = CONQUISTAS.filter(function (c) { return p.conquistas[c.id]; }).length;
    var nome = p.nome || tr('painelVoce');
    var emoji = p.emoji || '🙂';
    var idNome = novoId('nome');
    var listaMissoes = MISSOES.map(function (m, i) {
      var feita = !!p.missoes[m.slug];
      var q = p.quizzes[m.slug];
      var estado = feita ? '✓ Concluída' : (q && q.passou ? 'Quiz ok, falta concluir' : 'A fazer');
      return '<li' + (feita ? ' class="feita"' : '') + '><a href="' + esc(urlMissao(m.slug)) + '"><span aria-hidden="true">' + esc(m.emoji) + '</span>' +
        '<span>' + (i + 1) + '. ' + esc(m.title) + '</span><span class="estado">' + estado + '</span></a></li>';
    }).join('');
    var opcoesEmoji = EMOJIS_PERFIL.map(function (e) {
      return '<label class="emoji-opcao"><input type="radio" name="emoji-perfil" value="' + esc(e) + '"' + (e === p.emoji ? ' checked' : '') + '><span>' + esc(e) + '</span></label>';
    }).join('');

    el.innerHTML = '<div class="painel">' +
      '<section class="cartao" aria-labelledby="painel-nome">' +
      '<div class="painel-perfil"><span class="painel-avatar" aria-hidden="true">' + esc(emoji) + '</span>' +
      '<div><h2 id="painel-nome">' + esc(nome) + '</h2><p class="painel-nivel">Nível: ' + esc(nv.atual.emoji) + ' ' + esc(nv.atual.name) + ' · ' + num(xp) + ' XP</p></div>' +
      '<div class="painel-xp"><div class="barra" role="progressbar" aria-label="Progresso até o próximo nível" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + nv.pct + '">' +
      '<div class="barra-preenchida" style="width:' + nv.pct + '%"></div></div>' +
      '<p><span>' + (nv.proximo ? 'Faltam ' + num(nv.faltam) + ' XP para ' + esc(nv.proximo.emoji) + ' ' + esc(nv.proximo.name) : tx('painelNivelMaximo')) + '</span>' +
      '<span>' + num(xp) + ' de ' + num(xpMaximo()) + ' XP possíveis</span></p></div></div></section>' +

      '<div class="painel-numeros">' +
      '<div class="painel-numero"><strong>' + feitas + '/' + MISSOES.length + '</strong><span>missões concluídas</span></div>' +
      '<div class="painel-numero"><strong>' + quizzesOk + '/' + comQuiz.length + '</strong><span>quizzes aprovados</span></div>' +
      '<div class="painel-numero"><strong>' + ganhas + '/' + CONQUISTAS.length + '</strong><span>conquistas</span></div></div>' +

      '<section class="cartao" aria-labelledby="painel-missoes"><h2 id="painel-missoes">Suas missões</h2>' +
      '<ul class="lista-missoes-feitas">' + listaMissoes + '</ul></section>' +

      '<section class="cartao" aria-labelledby="painel-conquistas"><h2 id="painel-conquistas">Conquistas</h2>' +
      '<p>' + tx('painelConquistasTexto') + '</p>' + htmlConquistas(p, true) + '</section>' +

      '<section class="cartao" aria-labelledby="painel-niveis"><h2 id="painel-niveis">Níveis</h2>' + htmlNiveis(nv.atual.id) + '</section>' +

      '<section class="cartao" aria-labelledby="painel-perfil-titulo"><h2 id="painel-perfil-titulo">' + tx('painelPerfilTitulo') + '</h2>' +
      '<form class="form-perfil" novalidate>' +
      '<div class="campo"><label for="' + idNome + '">' + tx('painelNomeRotulo') + '</label>' +
      '<input type="text" id="' + idNome + '" name="nome" maxlength="40" autocomplete="nickname" value="' + esc(p.nome) + '" aria-describedby="' + idNome + '-dica">' +
      '<p class="campo-dica" id="' + idNome + '-dica">' + tx('painelNomeDica') + '</p></div>' +
      '<fieldset class="campo"><legend>Escolha um emoji</legend><div class="emojis">' + opcoesEmoji + '</div></fieldset>' +
      '<button type="submit" class="botao">Salvar</button></form></section>' +

      '<section class="cartao" aria-labelledby="painel-onde"><h2 id="painel-onde">' + tx('painelOndeTitulo') + '</h2>' +
      '<p>' + tx('painelOndeTexto', { nome: NOME_DE_QUEM_DEU }) + '</p>' +
      '<div class="caixa-aviso"><p><strong>' + tx('painelApagarPergunta') + '</strong> ' + tx('painelApagarTexto') + '</p>' +
      '<button type="button" class="botao botao-perigo botao-pequeno botao-apagar">' + tx('painelApagarBotao') + '</button></div></section>' +
      '</div>';

    $('.form-perfil', el).addEventListener('submit', function (e) {
      e.preventDefault();
      var escolhido = $('input[name="emoji-perfil"]:checked', el);
      salvarPerfil($('#' + idNome, el).value, escolhido ? escolhido.value : '');
      renderPainel(el);
      toast(tr('painelSalvoToast'));
      var t = $('#painel-nome', el); t.setAttribute('tabindex', '-1'); t.focus();
    });
    $('.botao-apagar', el).addEventListener('click', function () {
      if (window.confirm(tr('painelApagarConfirmar'))) {
        apagarProgresso();
        renderPainel(el);
        toast(tr('painelApagadoToast'));
        var t = $('#painel-nome', el); t.setAttribute('tabindex', '-1'); t.focus();
      }
    });
  }

  /* ============================== glossário ============================== */
  function renderGlossario(el) {
    var termos = (window.B2M_GLOSSARIO || []).slice().sort(function (a, b) { return a.term.localeCompare(b.term, 'pt-BR', { sensitivity: 'base' }); });
    if (!termos.length) { el.innerHTML = '<p>' + tx('glossarioVazio') + '</p>'; return; }
    var porSlug = {};
    termos.forEach(function (t) { porSlug[t.slug] = t; });
    var grupos = {};
    var letras = [];
    termos.forEach(function (t) {
      var l = semAcento(t.term).charAt(0).toUpperCase();
      if (!/[A-Z]/.test(l)) l = '#';
      if (!grupos[l]) { grupos[l] = []; letras.push(l); }
      grupos[l].push(t);
    });
    var idBusca = novoId('busca');
    var html = '<nav class="az" aria-label="Letras do glossário"><ul>' + letras.map(function (l) {
      return '<li><a href="#letra-' + (l === '#' ? 'numeros' : l.toLowerCase()) + '">' + l + '</a></li>';
    }).join('') + '</ul></nav>' +
      '<div class="glossario-busca campo"><label for="' + idBusca + '">' + tx('glossarioBusca') + '</label>' +
      '<input type="search" id="' + idBusca + '" autocomplete="off" spellcheck="false" placeholder="' + tx('glossarioExemplo') + '">' +
      '<p class="glossario-contagem" aria-live="polite">' + termos.length + ' termos</p></div>';
    html += letras.map(function (l) {
      var idLetra = 'letra-' + (l === '#' ? 'numeros' : l.toLowerCase());
      return '<section class="letra" id="' + idLetra + '" aria-labelledby="' + idLetra + '-t"><h2 id="' + idLetra + '-t">' + l + '</h2><div class="termos">' +
        grupos[l].map(function (t) {
          var missao = t.missionSlug ? acharMissao(t.missionSlug) : null;
          var relacionados = (t.related || []).filter(function (s) { return porSlug[s]; }).map(function (s) {
            return '<a href="#' + esc(s) + '">' + esc(porSlug[s].term) + '</a>';
          });
          var busca = semAcento([t.term].concat(t.aliases || []).concat([t.short]).join(' '));
          return '<article class="cartao termo" id="' + esc(t.slug) + '" data-busca="' + esc(busca) + '">' +
            '<h3>' + esc(t.term) + '</h3><p class="termo-curto">' + esc(t.short) + '</p><p>' + esc(t.long) + '</p>' +
            ((t.aliases && t.aliases.length) ? '<p class="termo-extra">Também chamado de: ' + t.aliases.map(esc).join(', ') + '</p>' : '') +
            (relacionados.length ? '<p class="termo-extra">Veja também: ' + relacionados.join(', ') + '</p>' : '') +
            (missao ? '<p class="termo-extra">Aprenda mais na missão <a href="' + esc(urlMissao(missao.slug)) + '">' + esc(missao.emoji) + ' ' + esc(missao.title) + '</a></p>' : '') +
            '</article>';
        }).join('') + '</div></section>';
    }).join('');
    html += '<p class="glossario-nada caixa-aviso" hidden>Nenhum termo encontrado. Tente outra palavra (sem acento também funciona).</p>';
    el.innerHTML = html;

    var campo = document.getElementById(idBusca);
    var contagem = $('.glossario-contagem', el);
    var nada = $('.glossario-nada', el);
    var timer = null;
    campo.addEventListener('input', function () {
      var q = semAcento(campo.value.trim());
      var visiveis = 0;
      $$('.termo', el).forEach(function (art) {
        var mostra = !q || art.getAttribute('data-busca').indexOf(q) !== -1;
        art.hidden = !mostra;
        if (mostra) visiveis += 1;
      });
      $$('.letra', el).forEach(function (sec) { sec.hidden = !$('.termo:not([hidden])', sec); });
      nada.hidden = visiveis > 0;
      clearTimeout(timer);
      timer = setTimeout(function () {
        contagem.textContent = q ? (visiveis + ' ' + plural(visiveis, 'termo encontrado', 'termos encontrados')) : (termos.length + ' termos');
      }, 400);
    });
  }

  /* ============ OUVIR: ler em voz alta (só liga com B2M_CONFIG.ouvir = true) ============ */
  // Usa a voz do próprio aparelho (Web Speech API). Se não houver voz em português,
  // os botões "🔊 Ouvir" simplesmente não aparecem. Nada é enviado para a internet por este site.
  var fala = (OUVIR_LIGADO && window.speechSynthesis && typeof window.SpeechSynthesisUtterance === 'function') ? window.speechSynthesis : null;
  var vozPt = fala ? escolherVoz() : null;
  var botaoFalando = null;
  var leituraAtual = 0;
  var ORDINAIS = ['Primeira', 'Segunda', 'Terceira', 'Quarta', 'Quinta', 'Sexta', 'Sétima', 'Oitava'];
  var REGEX_EMOJI = null;
  try { REGEX_EMOJI = new RegExp('[\\p{Extended_Pictographic}\\u{1F1E6}-\\u{1F1FF}\\u{1F3FB}-\\u{1F3FF}\\u{FE0F}\\u{200D}\\u{20E3}]', 'gu'); } catch (e) { REGEX_EMOJI = null; }
  var PULAR_NA_FALA = '[aria-hidden="true"], [hidden], .sr-only, button, input, select, textarea, script, style, svg, noscript, [data-ferramenta], [data-recursos], [data-nao-ler]';
  var BLOCOS_DA_FALA = 'p, li, h1, h2, h3, h4, h5, h6, summary, td, th, caption, blockquote, dt, dd, legend, label, figcaption, div, section, article, tr, small';

  function escolherVoz() {
    var vozes = [];
    try { vozes = fala.getVoices() || []; } catch (e) { vozes = []; }
    var br = null, pt = null;
    for (var i = 0; i < vozes.length; i++) {
      var lingua = String(vozes[i].lang || '').replace('_', '-').toLowerCase();
      if (!br && lingua.indexOf('pt-br') === 0) br = vozes[i];
      if (!pt && lingua.indexOf('pt') === 0) pt = vozes[i];
    }
    return br || pt;
  }
  function atualizarVozes() {
    vozPt = escolherVoz();
    $$('.ouvir-botao').forEach(function (b) { b.hidden = !vozPt; });
    if (!vozPt && botaoFalando) pararLeitura();
  }
  function limparFala(texto) {
    texto = String(texto == null ? '' : texto);
    texto = REGEX_EMOJI ? texto.replace(REGEX_EMOJI, ' ') : texto.replace(/[\uD83C-\uDBFF][\uDC00-\uDFFF]|[\u2600-\u27BF\uFE0F\u200D\u20E3]/g, ' ');
    texto = texto.replace(/[\u2190-\u21FF\u2713\u2717\u00D7]/g, ' ').replace(/[ \t\r\u00A0]+/g, ' ');
    return texto.split(/\n+/).map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) {
      return /[.!?:;…,]$/.test(l) ? l : l + '.';
    }).join(' ');
  }
  // texto visível de um pedaço da página, sem emojis, sem o que está escondido e sem botões
  function textoParaFala(el, jaCopiado) {
    if (!el) return '';
    var copia = jaCopiado ? el : el.cloneNode(true);
    $$('details:not([open])', copia).forEach(function (d) {
      Array.prototype.slice.call(d.children).forEach(function (c) { if (c.tagName !== 'SUMMARY') d.removeChild(c); });
    });
    $$(PULAR_NA_FALA, copia).forEach(function (x) { if (x.parentNode) x.parentNode.removeChild(x); });
    $$(BLOCOS_DA_FALA, copia).forEach(function (b) {
      b.insertBefore(document.createTextNode('\n'), b.firstChild);
      b.appendChild(document.createTextNode('\n'));
    });
    return limparFala(copia.textContent);
  }
  function pedacosDaFala(texto) {
    var frases = texto.replace(/([.!?…]+)\s+/g, '$1\u0001').split('\u0001');
    var pedacos = [], atual = '';
    frases.forEach(function (f) {
      if (atual && (atual + ' ' + f).length > 220) { pedacos.push(atual); atual = ''; }
      atual = atual ? atual + ' ' + f : f;
    });
    if (atual.trim()) pedacos.push(atual);
    return pedacos.filter(function (p) { return p.trim(); });
  }
  function estadoBotao(b, falando) {
    var assunto = b.getAttribute('data-assunto');
    b.classList.toggle('falando', falando);
    b.innerHTML = '<span aria-hidden="true">' + (falando ? '⏹' : '🔊') + '</span> ' + tx(falando ? 'parar' : 'ouvir');
    b.setAttribute('aria-label', falando ? tr('pararRotulo') : tr('ouvir') + (assunto ? ': ' + assunto : ''));
  }
  function terminarLeitura() {
    var b = botaoFalando;
    botaoFalando = null;
    if (b) estadoBotao(b, false);
  }
  function pararLeitura() {
    leituraAtual += 1;
    if (fala) { try { fala.cancel(); } catch (e) { /* nada */ } }
    terminarLeitura();
  }
  function lerEmVozAlta(texto, botao) {
    if (!fala || !vozPt) return false;
    pararLeitura();
    var pedacos = pedacosDaFala(limparFala(texto));
    if (!pedacos.length) return false;
    var minha = leituraAtual;
    botaoFalando = botao || null;
    if (botao) estadoBotao(botao, true);
    pedacos.forEach(function (trecho, i) {
      var u = new window.SpeechSynthesisUtterance(trecho);
      try { u.voice = vozPt; } catch (e) { /* alguns navegadores recusam: fica só o idioma */ }
      u.lang = vozPt.lang || 'pt-BR';
      u.rate = 0.95;
      u.onerror = function () { if (minha === leituraAtual) terminarLeitura(); };
      if (i === pedacos.length - 1) u.onend = function () { if (minha === leituraAtual) terminarLeitura(); };
      fala.speak(u);
    });
    return true;
  }
  function adicionarBotaoOuvir(alvo, onde, assunto, obterTexto) {
    if (!fala || !alvo) return null;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'ouvir-botao';
    if (assunto) b.setAttribute('data-assunto', assunto);
    b.hidden = !vozPt;
    estadoBotao(b, false);
    b.addEventListener('click', function () {
      if (botaoFalando === b) { pararLeitura(); return; }
      lerEmVozAlta(obterTexto(), b);
    });
    alvo.insertAdjacentElement(onde, b);
    return b;
  }
  function iniciarOuvir() {
    if (!fala) return;
    if (fala.addEventListener) fala.addEventListener('voiceschanged', atualizarVozes);
    else fala.onvoiceschanged = atualizarVozes;
    window.addEventListener('pagehide', pararLeitura);
    // 1) cada seção (<h2>) do texto da missão
    var artigo = $('article.texto');
    if (artigo) {
      Array.prototype.slice.call(artigo.children).forEach(function (h) {
        if (h.tagName !== 'H2') return;
        adicionarBotaoOuvir(h, 'afterend', textoParaFala(h).replace(/[.:]$/, ''), function () {
          var caixa = document.createElement('div');
          caixa.appendChild(h.cloneNode(true));
          for (var n = h.nextElementSibling; n && n.tagName !== 'H2'; n = n.nextElementSibling) caixa.appendChild(n.cloneNode(true));
          return textoParaFala(caixa, true);
        });
      });
    }
    // 2) qualquer bloco marcado com data-ouvir (o botão entra logo depois do primeiro título dele)
    $$('[data-ouvir]').forEach(function (el) {
      var balao = $('.balao', el);
      var titulo = $('h1, h2, h3, h4', el);
      var assunto = el.getAttribute('data-ouvir') || (titulo ? textoParaFala(titulo).replace(/[.:]$/, '') : '');
      var lerBloco = function () { return textoParaFala(el); };
      if (balao) adicionarBotaoOuvir(balao, 'beforeend', assunto, lerBloco);
      else if (titulo) adicionarBotaoOuvir(titulo, 'afterend', assunto, lerBloco);
      else adicionarBotaoOuvir(el, 'afterbegin', assunto, lerBloco);
    });
  }

  /* ============ BITINHO, o mascote (versão kids): <div data-bitinho>balão opcional</div> ============ */
  var BITINHO_SVG =
    '<svg class="bitinho" viewBox="0 0 120 124" aria-hidden="true" focusable="false">' +
    '<ellipse cx="60" cy="119" rx="30" ry="4.5" fill="#1B1530" opacity=".14"/>' +
    '<ellipse cx="46" cy="110" rx="9" ry="5.5" fill="#1B1530"/><ellipse cx="74" cy="110" rx="9" ry="5.5" fill="#1B1530"/>' +
    '<path d="M22 60C11 55 8 45 12 34" fill="none" stroke="#1B1530" stroke-width="4.5" stroke-linecap="round"/>' +
    '<circle cx="12" cy="31" r="6.5" fill="#FCA43D" stroke="#1B1530" stroke-width="3.5"/>' +
    '<path d="M98 66c9 4 12 11 10 19" fill="none" stroke="#1B1530" stroke-width="4.5" stroke-linecap="round"/>' +
    '<circle cx="107" cy="88" r="6.5" fill="#FCA43D" stroke="#1B1530" stroke-width="3.5"/>' +
    '<path d="M55 17v-7M65 17v-7" stroke="#1B1530" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="60" cy="60" r="44" fill="#F7931A" stroke="#1B1530" stroke-width="4"/>' +
    '<circle cx="60" cy="60" r="35.5" fill="none" stroke="#B45509" stroke-width="2.5" stroke-dasharray="4 5" opacity=".6"/>' +
    '<path d="M29 43a36 36 0 0 1 22-17" fill="none" stroke="#FFDBA8" stroke-width="5" stroke-linecap="round" opacity=".85"/>' +
    '<ellipse cx="46" cy="55" rx="5.5" ry="7.5" fill="#1B1530"/><ellipse cx="74" cy="55" rx="5.5" ry="7.5" fill="#1B1530"/>' +
    '<circle cx="48" cy="52" r="2.1" fill="#fff"/><circle cx="76" cy="52" r="2.1" fill="#fff"/>' +
    '<ellipse cx="34" cy="68" rx="6.5" ry="3.8" fill="#E11D48" opacity=".35"/><ellipse cx="86" cy="68" rx="6.5" ry="3.8" fill="#E11D48" opacity=".35"/>' +
    '<path d="M47 70q13 14 26 0z" fill="#1B1530" stroke="#1B1530" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M53.5 76.6q6.5 4.6 13 0q-6.5-3.2-13 0z" fill="#FB7185"/></svg>';
  function renderBitinho(el) {
    if (el.getAttribute('data-bitinho-pronto')) return;
    el.setAttribute('data-bitinho-pronto', 'sim');
    if (el.children.length || el.textContent.trim()) {
      var balao = document.createElement('div');
      balao.className = 'balao';
      while (el.firstChild) balao.appendChild(el.firstChild);
      el.appendChild(balao);
      el.classList.add('bitinho-fala');
    }
    el.insertAdjacentHTML('afterbegin', BITINHO_SVG);
  }

  /* ============================ preenchimentos ============================ */
  function preencherTotais() {
    var minutos = MISSOES.reduce(function (s, m) { return s + (m.durationMin || 0); }, 0);
    var h = Math.floor(minutos / 60), mm = minutos % 60;
    var valores = {
      'missoes': String(MISSOES.length),
      'minutos': (h ? h + 'h' + (mm ? String(mm).padStart(2, '0') : '') : mm + ' min'),
      'xp-maximo': num(xpMaximo()),
      'xp-missoes': num(MISSOES.reduce(function (s, m) { return s + (m.xp || 0); }, 0)),
      'quizzes': String(slugsComQuiz().length),
      'xp-quiz-passou': num(XP_QUIZ.passou),
      'xp-quiz-perfeito': num(XP_QUIZ.perfeito)
    };
    $$('[data-total]').forEach(function (el) {
      var v = valores[el.getAttribute('data-total')];
      if (v != null) el.textContent = v;
    });
  }
  function renderRegras(el) {
    var regras = window.B2M_REGRAS_DE_OURO || [];
    el.classList.add('regras');
    el.innerHTML = regras.map(function (r, i) {
      return '<li class="regra"><span class="regra-num" aria-hidden="true">' + (i + 1) + '</span><h3>' + esc(r) + '</h3></li>';
    }).join('');
  }
  function marcarTabelasRolaveis() {
    $$('.tabela').forEach(function (t, i) {
      if (t.scrollWidth > t.clientWidth + 1) {
        t.setAttribute('tabindex', '0');
        t.setAttribute('role', 'region');
        if (!t.getAttribute('aria-label')) {
          var cap = $('caption', t);
          t.setAttribute('aria-label', cap ? cap.textContent : 'Tabela ' + (i + 1) + ' (role para o lado)');
        }
      }
    });
  }
  function rolarParaAncora() {
    if (!window.location.hash) return;
    var alvo = null;
    try { alvo = document.getElementById(decodeURIComponent(window.location.hash.slice(1))); } catch (e) { alvo = null; }
    if (alvo) setTimeout(function () { alvo.scrollIntoView({ block: 'start', behavior: 'instant' }); }, 30);
  }
  function adicionarManifesto() {
    // O manifesto (ícone para "instalar" o site) só funciona online; abrindo o arquivo direto, ele daria erro.
    if (!/^https?:$/.test(window.location.protocol) || CFG.manifesto === false) return;
    var link = document.createElement('link');
    link.rel = 'manifest';
    link.href = url(CFG.manifesto || 'manifest.webmanifest');
    document.head.appendChild(link);
  }

  /* ============================== montagem ============================== */
  function montarTudo() {
    adicionarManifesto();
    montarCabecalho();
    montarRodape();
    $$('[data-nome-presenteador]').forEach(function (el) { el.textContent = NOME_DE_QUEM_DEU; });
    preencherTotais();
    $$('[data-regras-de-ouro]').forEach(renderRegras);

    var slugMissao = corpo.getAttribute('data-missao');
    var missaoAtual = slugMissao ? acharMissao(slugMissao) : null;
    // confere as conquistas ANTES de desenhar os painéis (assim o que acabou de ganhar já aparece)
    var ehPresente = corpo.getAttribute('data-pagina') === 'presente' || slugMissao === 'seu-presente';
    conferirConquistas({ atividade: true, presente: ehPresente });
    if (missaoAtual) {
      $$('[data-missao-topo]').forEach(function (el) { renderTopoMissao(el, missaoAtual); });
      $$('[data-navegacao-missao]').forEach(function (el) { renderNavegacaoMissao(el, missaoAtual); });
      $$('[data-indice]').forEach(renderIndice);
      if (!$('title').textContent) document.title = missaoAtual.title + ' · ' + NOME_DO_SITE;
    }
    $$('[data-missoes]').forEach(renderGradeMissoes);
    $$('[data-quiz]').forEach(montarQuiz);
    $$('[data-concluir]').forEach(function (el) {
      if (!el.id) el.id = 'concluir-' + el.getAttribute('data-concluir');
      renderConcluir(el);
    });
    $$('[data-conquistas]').forEach(function (el) { el.innerHTML = htmlConquistas(lerProgresso(), false); });
    $$('[data-niveis]').forEach(function (el) { el.innerHTML = htmlNiveis(nivelDe(calcularXp()).atual.id); });
    $$('[data-painel]').forEach(renderPainel);
    $$('[data-glossario]').forEach(renderGlossario);
    $$('[data-bitinho]').forEach(renderBitinho);
    iniciarOuvir();
    marcarTabelasRolaveis();
    rolarParaAncora();

    // Quando o progresso muda (quiz, missão concluída…), atualiza o que depende dele.
    document.addEventListener('b2m:progresso', function () {
      atualizarXpDoMenu();
      $$('[data-concluir]').forEach(function (el) { if (!el.contains(document.activeElement)) renderConcluir(el); });
      $$('[data-missoes]').forEach(renderGradeMissoes);
    });

  }

  /* API pública: as ferramentas (js/ferramentas.js) podem usar window.B2M. */
  window.B2M = {
    raiz: function () { return RAIZ; },
    url: url,
    urlMissao: urlMissao,
    missoes: function () { return MISSOES.slice(); },
    missao: acharMissao,
    progresso: lerProgresso,
    concluirMissao: concluirMissao,
    registrarQuiz: registrarQuiz,
    salvarPerfil: salvarPerfil,
    apagarProgresso: apagarProgresso,
    xp: function () { return calcularXp(); },
    xpMaximo: xpMaximo,
    nivel: function () { return nivelDe(calcularXp()); },
    conferirConquistas: conferirConquistas,
    toast: toast,
    celebrar: celebrar,
    escapar: esc,
    formatarNumero: num,
    nomeDeQuemDeu: function () { return NOME_DE_QUEM_DEU; },
    // versão kids
    ehKids: function () { return CFG.site === 'kids'; },
    config: function () { return CFG; },
    podeOuvir: function () { return !!(fala && vozPt); },
    ouvir: function (texto) { return lerEmVozAlta(texto, null); },
    pararDeOuvir: pararLeitura,
    textoParaFala: textoParaFala
  };

  montarTudo();
})();

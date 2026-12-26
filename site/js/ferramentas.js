/* =====================================================================
   FERRAMENTAS.JS — as ferramentas interativas do site (calculadora de
   sats, preço, inflação, hash, minerador, dado, golpe ou não, endereço,
   taxas, oferta/halving) e a lista de recursos para estudar.

   COMO USAR NUMA PÁGINA: coloque uma <div> vazia onde quiser a ferramenta:
     <div data-ferramenta="calculadora-sats"></div>
   Nomes que existem:
     calculadora-sats · preco · inflacao · hash · minerador · dado ·
     golpe-ou-nao · endereco · taxas · oferta · halving
   Opções (na mesma <div>):
     data-titulo="nao"  esconde o título do cartão (use quando a página já tem um <h2>)
     data-limite="5"    só no golpe-ou-nao: quantas situações por rodada
   Lista de recursos (livros, sites...), com filtros opcionais:
     <div data-recursos data-nivel="iniciante" data-tipo="livro,site"></div>
     nível: iniciante, intermediario, avancado · tipo: site, ferramenta, livro, documentario

   O QUE DÁ PARA EDITAR AQUI: os textos de cada ferramenta (estão perto do
   nome dela, em português). Os DADOS ficam em outros arquivos:
   golpes em js/golpes-dados.js, recursos em js/recursos-dados.js,
   IPCA em js/dados.js.

   INTERNET: a ÚNICA coisa que este arquivo busca fora é o preço do
   bitcoin (CoinGecko). Sem internet tudo continua funcionando: a pessoa
   digita o preço à mão. Nada aqui gera ou aceita as 12 palavras.
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- 1. Configurações (pode mexer) ---------- */
  var URL_PRECO = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=brl,usd';
  var ESPERA_PRECO_MS = 5000;              // desiste do preço ao vivo depois de 5 segundos
  var CHAVE_PRECO_MANUAL = 'b2m-preco-manual'; // onde o preço digitado fica guardado no navegador
  var ENDERECO_EXEMPLO = 'bc1qcr8te4kr609gcawutmrza0j4xv80jy8z306fyu'; // exemplo público do BIP 84
  var URL_MEMPOOL = 'https://mempool.space/pt/';

  /* ---------- 2. Ajudantes (não precisa mexer) ---------- */
  var SATS_POR_BTC = 100000000;
  var contadorIds = 0;
  function novoId(prefixo) { contadorIds++; return 'ft-' + prefixo + '-' + contadorIds; }
  function $(seletor, raiz) { return (raiz || document).querySelector(seletor); }
  function $$(seletor, raiz) { return Array.prototype.slice.call((raiz || document).querySelectorAll(seletor)); }
  function esc(texto) {
    return String(texto == null ? '' : texto).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var formatos = {};
  function numero(valor, minCasas, maxCasas) {
    var chave = minCasas + '|' + maxCasas;
    if (!formatos[chave]) {
      formatos[chave] = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: minCasas, maximumFractionDigits: maxCasas });
    }
    return formatos[chave].format(valor);
  }
  function inteiro(valor) { return numero(Math.round(valor), 0, 0); }
  function casasDinheiro(valor) { var a = Math.abs(valor); return a > 0 && a < 1 ? 4 : 2; }
  function reais(valor) { return 'R$\u00a0' + numero(valor, 2, casasDinheiro(valor)); }
  function dolares(valor) { return 'US$\u00a0' + numero(valor, 2, 2); }
  function btc(valor) { return numero(valor, 0, 8); }
  function pct(valor) { return numero(valor, 1, 1) + '%'; }
  function mesAno(ms) { return new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(ms)); }
  function hora(data) { return new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' }).format(data); }
  function raizDoSite() { return (document.body && document.body.getAttribute('data-raiz')) || ''; }
  function avisar(texto) { if (window.B2M && window.B2M.toast) window.B2M.toast(texto); }
  function guardar(chave, valor) { try { if (valor === null) localStorage.removeItem(chave); else localStorage.setItem(chave, valor); } catch (e) { /* navegador sem localStorage */ } }
  function ler(chave) { try { return localStorage.getItem(chave); } catch (e) { return null; } }

  /* Lê números do jeito brasileiro: "0,001" -> 0.001 · "1.000" -> 1000 · "1.234,56" -> 1234.56.
     Também aceita "0.001" (ponto decimal) e ignora "R$", "sats", "BTC". Devolve null se não entender. */
  function lerNumero(texto) {
    var s = String(texto || '').toLowerCase().replace(/us\$|r\$|\$|₿|btc|sats?/g, '').replace(/[\s\u00a0\u202f_]/g, '');
    if (s === '' || s.charAt(0) === '-') return null;
    if (s.charAt(0) === '+') s = s.slice(1);
    if (!/^[\d.,]+$/.test(s) || !/\d/.test(s)) return null;
    var virgulas = (s.match(/,/g) || []).length;
    var pontos = (s.match(/\./g) || []).length;
    var normal;
    if (virgulas > 1) return null;
    if (virgulas === 1) {
      var partes = s.split(',');
      if (partes[1].indexOf('.') !== -1) return null;
      if (pontos > 0 && !/^\d{1,3}(\.\d{3})+$/.test(partes[0])) return null;
      normal = (partes[0].replace(/\./g, '') || '0') + '.' + partes[1];
    } else if (pontos === 0) {
      normal = s;
    } else if (pontos === 1) {
      var p = s.split('.');
      var pareceMilhar = /^[1-9]\d{0,2}$/.test(p[0]) && /^\d{3}$/.test(p[1]);
      normal = pareceMilhar ? p[0] + p[1] : (p[0] || '0') + '.' + p[1];
    } else {
      if (!/^\d{1,3}(\.\d{3})+$/.test(s)) return null;
      normal = s.replace(/\./g, '');
    }
    if (normal.charAt(normal.length - 1) === '.') normal = normal.slice(0, -1);
    var v = Number(normal);
    return isFinite(v) ? v : null;
  }

  /* Quantos sats um valor em reais compra (para baixo, sem o tropeço do ponto flutuante). */
  function reaisParaSats(valor, precoBtc) {
    if (!(precoBtc > 0) || !isFinite(valor)) return 0;
    var bruto = (valor / precoBtc) * SATS_POR_BTC;
    var perto = Math.round(bruto);
    return Math.abs(bruto - perto) <= Math.max(1e-6, Math.abs(bruto) * 1e-12) ? perto : Math.floor(bruto);
  }

  /* Aleatório justo com o gerador criptográfico do navegador (para jogos e simulações). */
  function aleatorio(maxExclusivo) {
    var limite = 4294967296 - (4294967296 % maxExclusivo);
    var buf = new Uint32Array(1);
    for (;;) {
      window.crypto.getRandomValues(buf);
      if (buf[0] < limite) return buf[0] % maxExclusivo;
    }
  }
  function embaralhar(lista) {
    var copia = lista.slice();
    for (var i = copia.length - 1; i > 0; i--) {
      var j = aleatorio(i + 1);
      var t = copia[i]; copia[i] = copia[j]; copia[j] = t;
    }
    return copia;
  }

  /* Topo do cartão de cada ferramenta (some com data-titulo="nao"). */
  function cabecalho(raiz, emoji, nome, descricao) {
    if (raiz.getAttribute('data-titulo') === 'nao') return '';
    return '<div class="ft-cabeca"><span class="ft-emoji" aria-hidden="true">' + emoji + '</span>' +
      '<div><p class="ft-nome">' + nome + '</p><p class="ft-desc">' + descricao + '</p></div></div>';
  }
  function faltaDados(raiz, arquivo) {
    raiz.innerHTML = '<p class="ft-erro">Os dados desta ferramenta não foram carregados. ' +
      'Confira se a página tem <code>&lt;script src="js/' + esc(arquivo) + '"&gt;&lt;/script&gt;</code> antes do ferramentas.js.</p>';
  }

  /* ---------- 3. SHA-256 em JavaScript puro (funciona até abrindo com dois cliques) ---------- */
  var K256 = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];
  var HEX_BYTE = [];
  for (var hb = 0; hb < 256; hb++) HEX_BYTE.push((hb < 16 ? '0' : '') + hb.toString(16));
  var W256 = new Int32Array(64);

  function utf8(texto) {
    if (window.TextEncoder) return new TextEncoder().encode(texto);
    var s = unescape(encodeURIComponent(texto)); var out = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
    return out;
  }
  function paraHex(bytes) { var s = ''; for (var i = 0; i < bytes.length; i++) s += HEX_BYTE[bytes[i]]; return s; }

  function sha256Hex(bytes) {
    var h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    var n = bytes.length;
    var total = Math.ceil((n + 9) / 64) * 64;
    var m = new Uint8Array(total);
    m.set(bytes); m[n] = 0x80;
    var alto = Math.floor(n / 0x20000000), baixo = (n * 8) >>> 0;
    m[total - 8] = (alto >>> 24) & 255; m[total - 7] = (alto >>> 16) & 255; m[total - 6] = (alto >>> 8) & 255; m[total - 5] = alto & 255;
    m[total - 4] = (baixo >>> 24) & 255; m[total - 3] = (baixo >>> 16) & 255; m[total - 2] = (baixo >>> 8) & 255; m[total - 1] = baixo & 255;
    var w = W256;
    for (var off = 0; off < total; off += 64) {
      for (var i = 0; i < 16; i++) {
        var j = off + i * 4;
        w[i] = (m[j] << 24) | (m[j + 1] << 16) | (m[j + 2] << 8) | m[j + 3];
      }
      for (i = 16; i < 64; i++) {
        var x = w[i - 15], y = w[i - 2];
        var s0 = ((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3);
        var s1 = ((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }
      var a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
      for (i = 0; i < 64; i++) {
        var S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        var ch = (e & f) ^ (~e & g);
        var t1 = (hh + S1 + ch + K256[i] + w[i]) | 0;
        var S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + maj) | 0;
        hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      h[0] = (h[0] + a) | 0; h[1] = (h[1] + b) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0;
      h[4] = (h[4] + e) | 0; h[5] = (h[5] + f) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + hh) | 0;
    }
    var out = '';
    for (i = 0; i < 8; i++) {
      var v = h[i];
      out += HEX_BYTE[(v >>> 24) & 255] + HEX_BYTE[(v >>> 16) & 255] + HEX_BYTE[(v >>> 8) & 255] + HEX_BYTE[v & 255];
    }
    return out;
  }

  /* Usa o SHA-256 do navegador quando dá; senão, o de cima. Sempre devolve uma Promise. */
  function sha256Texto(texto) {
    var bytes = utf8(texto);
    var subtle = window.crypto && window.crypto.subtle;
    if (subtle && window.isSecureContext !== false) {
      try {
        return subtle.digest('SHA-256', bytes).then(function (r) { return paraHex(new Uint8Array(r)); }, function () { return sha256Hex(bytes); });
      } catch (e) { /* cai no plano B */ }
    }
    return Promise.resolve(sha256Hex(bytes));
  }

  /* ---------- 4. Preço do bitcoin (compartilhado entre as ferramentas) ---------- */
  var preco = { brl: null, fonte: 'nenhum' };   // fonte: ao-vivo | manual | salvo | nenhum
  var aoVivo = null;                              // { brl, usd, quando }
  var busca = 'parada';                           // parada | buscando | ok | falhou
  var ouvintesPreco = [];
  (function () {
    var salvo = lerNumero(ler(CHAVE_PRECO_MANUAL));
    if (salvo > 0) { preco.brl = salvo; preco.fonte = 'salvo'; }
  })();
  function avisarPreco() { ouvintesPreco.forEach(function (f) { try { f(); } catch (e) { /* ignora */ } }); }

  function buscarPreco(forcar) {
    if (busca === 'buscando' || (busca !== 'parada' && !forcar)) return;
    if (!window.fetch) { busca = 'falhou'; avisarPreco(); return; }
    busca = 'buscando'; avisarPreco();
    var controle = window.AbortController ? new AbortController() : null;
    var relogio = setTimeout(function () { if (controle) controle.abort(); }, ESPERA_PRECO_MS);
    fetch(URL_PRECO, { signal: controle ? controle.signal : undefined, credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (d) {
        var b = d && d.bitcoin;
        if (!b || !(b.brl > 0)) throw new Error('sem preço');
        aoVivo = { brl: b.brl, usd: b.usd > 0 ? b.usd : null, quando: new Date() };
        if (preco.fonte !== 'manual') { preco.brl = b.brl; preco.fonte = 'ao-vivo'; }
        busca = 'ok';
      })
      .catch(function () { busca = aoVivo ? 'ok' : 'falhou'; })
      .then(function () { clearTimeout(relogio); avisarPreco(); });
  }

  function textoStatusPreco() {
    if (preco.fonte === 'manual') return 'Usando o preço que você digitou.';
    if (preco.fonte === 'ao-vivo' && aoVivo) return 'Preço ao vivo (CoinGecko), às ' + hora(aoVivo.quando) + '. Pode trocar se quiser.';
    if (busca === 'buscando') return preco.fonte === 'salvo' ? 'Usando o último preço digitado neste aparelho. Buscando o preço de agora…' : 'Buscando o preço de agora na internet…';
    if (preco.fonte === 'salvo') return 'Usando o último preço que você digitou neste aparelho (sem preço ao vivo agora).';
    return 'Sem preço ao vivo agora (sem internet?). Digite o preço de 1 bitcoin que aparece no app do seu banco ou corretora. Ex.: 600.000';
  }

  /* Campo "Preço de 1 bitcoin em R$", usado na calculadora e nas taxas. */
  function htmlCampoPreco(id) {
    return '<div class="ft-campo ft-campo-preco"><label for="' + id + '">Preço de 1 bitcoin em reais (R$)</label>' +
      '<input id="' + id + '" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" placeholder="ex.: 600.000" aria-describedby="' + id + '-dica">' +
      '<p class="ft-dica" id="' + id + '-dica"></p></div>';
  }
  function ligarCampoPreco(id) {
    var campo = document.getElementById(id);
    var dica = document.getElementById(id + '-dica');
    function mostrar() {
      if (document.activeElement !== campo) {
        campo.value = preco.brl > 0 ? numero(preco.brl, 0, 2) : '';
        campo.removeAttribute('aria-invalid');
      }
      if (campo.getAttribute('aria-invalid') !== 'true') dica.textContent = textoStatusPreco();
    }
    campo.addEventListener('input', function () {
      var v = lerNumero(campo.value);
      if (campo.value.trim() === '') {
        campo.removeAttribute('aria-invalid');
        preco.brl = aoVivo ? aoVivo.brl : null;
        preco.fonte = aoVivo ? 'ao-vivo' : 'nenhum';
        guardar(CHAVE_PRECO_MANUAL, null);
      } else if (v === null || v <= 0) {
        campo.setAttribute('aria-invalid', 'true');
        dica.textContent = 'Não entendi esse preço. Use só números, por exemplo: 600.000 ou 612.345,67';
        return;
      } else {
        campo.removeAttribute('aria-invalid');
        preco.brl = v; preco.fonte = 'manual';
        guardar(CHAVE_PRECO_MANUAL, String(v));
      }
      avisarPreco();
    });
    campo.addEventListener('blur', mostrar);
    ouvintesPreco.push(mostrar);
    mostrar();
  }

  /* ---------- 5. Gráfico de linha simples em SVG (inflação e oferta) ---------- */
  function grafico(o) {
    var W = 360, H = 220, E = 50, D = 14, C = 16, B = 28;
    function X(x) { return E + ((x - o.xMin) / (o.xMax - o.xMin)) * (W - E - D); }
    function Y(y) { return C + (1 - y / o.yMax) * (H - C - B); }
    function r(n) { return Math.round(n * 10) / 10; }
    function caminho(pontos) {
      return pontos.map(function (p, i) { return (i ? 'L' : 'M') + r(X(p[0])) + ' ' + r(Y(p[1])); }).join(' ');
    }
    var id = novoId('grafico');
    var s = '<svg class="ft-grafico" viewBox="0 0 ' + W + ' ' + H + '" role="img" focusable="false" aria-labelledby="' + id + '-t ' + id + '-d">' +
      '<title id="' + id + '-t">' + esc(o.titulo) + '</title><desc id="' + id + '-d">' + esc(o.descricao) + '</desc>';
    (o.yTicks || []).forEach(function (t) {
      s += '<line class="ft-g-grade" x1="' + E + '" x2="' + (W - D) + '" y1="' + r(Y(t[0])) + '" y2="' + r(Y(t[0])) + '"/>' +
        '<text x="' + (E - 6) + '" y="' + r(Y(t[0]) + 4) + '" text-anchor="end">' + esc(t[1]) + '</text>';
    });
    (o.xTicks || []).forEach(function (t, i, lista) {
      var ancora = i === 0 ? 'start' : i === lista.length - 1 ? 'end' : 'middle';
      s += '<text x="' + r(X(t[0])) + '" y="' + (H - 8) + '" text-anchor="' + ancora + '">' + esc(t[1]) + '</text>';
    });
    if (o.area && o.series[0]) {
      var pts = o.series[0].pontos;
      s += '<path class="ft-g-area" d="' + caminho(pts) + ' L' + r(X(pts[pts.length - 1][0])) + ' ' + r(Y(0)) + ' L' + r(X(pts[0][0])) + ' ' + r(Y(0)) + ' Z"/>';
    }
    (o.linhasH || []).forEach(function (l) {
      s += '<line class="ft-g-limite" x1="' + E + '" x2="' + (W - D) + '" y1="' + r(Y(l[0])) + '" y2="' + r(Y(l[0])) + '"/>' +
        '<text class="ft-g-forte" x="' + (W - D) + '" y="' + r(Y(l[0]) - 6) + '" text-anchor="end">' + esc(l[1]) + '</text>';
    });
    s += '<line class="ft-g-eixo" x1="' + E + '" x2="' + (W - D) + '" y1="' + r(Y(0)) + '" y2="' + r(Y(0)) + '"/>';
    o.series.forEach(function (serie) { s += '<path class="ft-g-linha ' + (serie.classe || '') + '" d="' + caminho(serie.pontos) + '"/>'; });
    if (o.marcador) {
      var mx = r(X(o.marcador.x)), my = r(Y(o.marcador.y));
      s += '<line class="ft-g-hoje" x1="' + mx + '" x2="' + mx + '" y1="' + r(Y(0)) + '" y2="' + (C + 8) + '"/>' +
        '<circle class="ft-g-ponto" cx="' + mx + '" cy="' + my + '" r="5"/>' +
        '<text class="ft-g-forte" x="' + r(mx + 6) + '" y="' + r(Y(o.yMax * 0.45)) + '" text-anchor="start">' + esc(o.marcador.rotulo) + '</text>';
    }
    return s + '</svg>';
  }

  /* =====================================================================
     6. AS FERRAMENTAS
     ===================================================================== */

  /* ----- 6.1 Calculadora de sats ----- */
  function montarCalculadora(raiz) {
    var id = novoId('calc');
    var atalhos = [1000, 10000, 100000, 1000000];
    raiz.innerHTML = cabecalho(raiz, '🧮', 'Calculadora de sats', 'Converta sats, bitcoin e reais. 1 bitcoin = 100 milhões de sats.') +
      '<div class="ft-chips" role="group" aria-label="Valores prontos em sats">' +
      atalhos.map(function (v) { return '<button type="button" class="ft-chip" data-sats="' + v + '">' + inteiro(v) + ' sats</button>'; }).join('') +
      '</div>' +
      '<div class="ft-linha">' +
      '<div class="ft-campo"><label for="' + id + '-sats">Sats</label><input id="' + id + '-sats" data-unidade="sats" type="text" inputmode="numeric" autocomplete="off" spellcheck="false" aria-describedby="' + id + '-erro"></div>' +
      '<div class="ft-campo"><label for="' + id + '-btc">Bitcoin (BTC)</label><input id="' + id + '-btc" data-unidade="btc" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" aria-describedby="' + id + '-erro"></div>' +
      '<div class="ft-campo"><label for="' + id + '-brl">Reais (R$)</label><input id="' + id + '-brl" data-unidade="brl" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" aria-describedby="' + id + '-erro"></div>' +
      '</div>' +
      '<p class="ft-erro" id="' + id + '-erro"></p>' +
      '<output class="ft-saida" id="' + id + '-saida" aria-live="polite"></output>' +
      htmlCampoPreco(id + '-preco') +
      '<p class="ft-dica">Dica: use vírgula para os centavos (0,001 BTC). 1 sat = 0,00000001 BTC.</p>';

    var campos = { sats: document.getElementById(id + '-sats'), btc: document.getElementById(id + '-btc'), brl: document.getElementById(id + '-brl') };
    var erro = document.getElementById(id + '-erro');
    var saida = document.getElementById(id + '-saida');
    var fonte = { unidade: 'sats', valor: 10000 };
    campos.sats.value = inteiro(10000);

    function converter() {
      var p = preco.brl > 0 ? preco.brl : null;
      var sats = null, valorBtc = null, valorBrl = null;
      if (fonte.valor !== null) {
        if (fonte.unidade === 'sats') { sats = Math.round(fonte.valor); valorBtc = sats / SATS_POR_BTC; valorBrl = p ? valorBtc * p : null; }
        else if (fonte.unidade === 'btc') { valorBtc = fonte.valor; sats = Math.round(fonte.valor * SATS_POR_BTC); valorBrl = p ? fonte.valor * p : null; }
        else { valorBrl = fonte.valor; if (p) { sats = reaisParaSats(fonte.valor, p); valorBtc = sats / SATS_POR_BTC; } }
      }
      if (fonte.unidade !== 'sats') campos.sats.value = sats === null ? '' : inteiro(sats);
      if (fonte.unidade !== 'btc') campos.btc.value = valorBtc === null ? '' : btc(valorBtc);
      if (fonte.unidade !== 'brl') campos.brl.value = valorBrl === null ? '' : numero(valorBrl, 2, casasDinheiro(valorBrl));

      var html = '';
      if (fonte.valor === null) {
        html = 'Digite um valor em qualquer campo.';
      } else if (sats === null) {
        html = 'Para converter reais, preencha o preço do bitcoin logo abaixo.';
      } else {
        html = '<strong class="ft-grande">' + inteiro(sats) + ' sats</strong>' +
          '<span>= ' + btc(valorBtc) + ' BTC' + (valorBrl !== null ? ' ≈ ' + reais(valorBrl) : '') + '</span>';
        if (sats > 2100000000000000) html += '<span class="ft-alerta">Isso é mais do que todos os bitcoins que um dia vão existir (21 milhões)!</span>';
      }
      if (p) {
        html += '<span class="ft-sub">R$ 1 compra ~' + inteiro(reaisParaSats(1, p)) + ' sats · 1 sat ≈ ' + reais(p / SATS_POR_BTC) + '</span>';
      }
      saida.innerHTML = html;
    }

    Object.keys(campos).forEach(function (unidade) {
      campos[unidade].addEventListener('input', function () {
        var texto = campos[unidade].value;
        var v = lerNumero(texto);
        if (texto.trim() === '') {
          fonte = { unidade: unidade, valor: null };
        } else if (v === null) {
          campos[unidade].setAttribute('aria-invalid', 'true');
          erro.textContent = 'Não entendi esse número. Use vírgula para decimais, por exemplo: 0,001';
          return;
        } else {
          fonte = { unidade: unidade, valor: v };
        }
        campos[unidade].removeAttribute('aria-invalid');
        erro.textContent = '';
        converter();
      });
      campos[unidade].addEventListener('blur', function () {
        if (fonte.unidade === unidade && fonte.valor !== null && campos[unidade].getAttribute('aria-invalid') !== 'true') {
          campos[unidade].value = unidade === 'sats' ? inteiro(fonte.valor) : unidade === 'btc' ? btc(fonte.valor) : numero(fonte.valor, 2, casasDinheiro(fonte.valor));
        }
      });
    });
    $$('[data-sats]', raiz).forEach(function (botao) {
      botao.addEventListener('click', function () {
        var v = Number(botao.getAttribute('data-sats'));
        fonte = { unidade: 'sats', valor: v };
        campos.sats.value = inteiro(v);
        $$('[aria-invalid]', raiz).forEach(function (c) { if (c !== document.getElementById(id + '-preco')) c.removeAttribute('aria-invalid'); });
        erro.textContent = '';
        converter();
      });
    });
    ligarCampoPreco(id + '-preco');
    ouvintesPreco.push(converter);
    converter();
    buscarPreco();
  }

  /* ----- 6.2 Preço do bitcoin agora (cartão pequeno) ----- */
  function montarPreco(raiz) {
    var id = novoId('preco');
    raiz.innerHTML =
      '<div class="ft-preco-corpo">' +
      '<span class="ft-preco-moeda" aria-hidden="true">₿</span>' +
      '<div class="ft-preco-texto">' +
      '<p class="ft-preco-rotulo">Preço de 1 bitcoin agora</p>' +
      '<div id="' + id + '-valor" aria-live="polite"></div>' +
      '<p class="ft-dica">Bitcoin oscila muito: pense em anos, não em dias.</p>' +
      '</div>' +
      '<button type="button" class="botao botao-pequeno botao-secundario ft-preco-botao" id="' + id + '-atualizar">Atualizar</button>' +
      '</div>';
    var valor = document.getElementById(id + '-valor');
    var botao = document.getElementById(id + '-atualizar');
    function mostrar() {
      botao.disabled = busca === 'buscando';
      if (aoVivo) {
        valor.innerHTML = '<p class="ft-preco-valor">' + reais(aoVivo.brl) + '</p>' +
          '<p class="ft-dica">' + (aoVivo.usd ? dolares(aoVivo.usd) + ' · ' : '') + 'R$ 1 compra ~' + inteiro(reaisParaSats(1, aoVivo.brl)) + ' sats · ' +
          'fonte: CoinGecko, às ' + hora(aoVivo.quando) + '</p>';
      } else if (busca === 'buscando' || busca === 'parada') {
        valor.innerHTML = '<p class="ft-preco-valor ft-carregando">Buscando…</p>';
      } else {
        valor.innerHTML = '<p class="ft-preco-valor ft-indisponivel">Indisponível agora</p>' +
          '<p class="ft-dica">Sem internet ou o serviço de preços não respondeu. Tudo bem: o resto do site funciona sem isso. ' +
          'Na <a href="' + esc(raizDoSite() + 'ferramentas.html#calculadora') + '">calculadora de sats</a> dá para digitar o preço à mão.</p>';
      }
    }
    botao.addEventListener('click', function () { buscarPreco(true); });
    ouvintesPreco.push(mostrar);
    mostrar();
    buscarPreco();
  }

  /* ----- 6.3 Calculadora da inflação (IPCA) ----- */
  function montarInflacao(raiz) {
    var ipca = window.B2M_IPCA;
    if (!ipca || !ipca.anos || !ipca.anos.length) { faltaDados(raiz, 'dados.js'); return; }
    var anos = ipca.anos;
    var primeiro = anos[0].year, ultimo = anos[anos.length - 1].year;
    var id = novoId('infl');
    var opcoes = '';
    for (var a = ultimo; a >= primeiro; a--) opcoes += '<option value="' + a + '"' + (a === 2015 ? ' selected' : '') + '>' + a + '</option>';
    raiz.innerHTML = cabecalho(raiz, '🫠', 'Calculadora da inflação', 'Quanto o dinheiro guardado “derreteu” desde aquele ano?') +
      '<div class="ft-linha">' +
      '<div class="ft-campo"><label for="' + id + '-valor">Quanto (R$)</label><input id="' + id + '-valor" type="text" inputmode="decimal" autocomplete="off" value="100" aria-describedby="' + id + '-erro"></div>' +
      '<div class="ft-campo"><label for="' + id + '-ano">No começo de qual ano?</label><select id="' + id + '-ano">' + opcoes + '</select></div>' +
      '</div>' +
      '<p class="ft-erro" id="' + id + '-erro"></p>' +
      '<output class="ft-saida" id="' + id + '-saida" aria-live="polite"></output>' +
      '<div id="' + id + '-grafico"></div>' +
      '<p class="ft-dica">Inflação oficial: IPCA do IBGE (<a href="' + esc(ipca.fonte && ipca.fonte.url) + '" target="_blank" rel="noopener noreferrer">fonte<span class="sr-only"> (abre em outra aba)</span></a>), ' +
      'ano a ano até ' + esc(ipca.atualizado && ipca.atualizado.dataUntil) + '. Quer a conta mês a mês? Use a ' +
      '<a href="' + esc(ipca.calculadoraBcb) + '" target="_blank" rel="noopener noreferrer">Calculadora do Cidadão do Banco Central<span class="sr-only"> (abre em outra aba)</span></a>.</p>';

    var campoValor = document.getElementById(id + '-valor');
    var campoAno = document.getElementById(id + '-ano');
    var erro = document.getElementById(id + '-erro');
    var saida = document.getElementById(id + '-saida');
    var lugarGrafico = document.getElementById(id + '-grafico');

    function calcular() {
      var valor = lerNumero(campoValor.value);
      var ano = Number(campoAno.value);
      if (valor === null || valor <= 0) {
        if (campoValor.value.trim() !== '') { campoValor.setAttribute('aria-invalid', 'true'); erro.textContent = 'Não entendi esse valor. Exemplo: 100 ou 1.500,50'; }
        saida.textContent = 'Digite um valor em reais.';
        lugarGrafico.innerHTML = '';
        return;
      }
      campoValor.removeAttribute('aria-invalid'); erro.textContent = '';
      var fator = 1;
      var pontos = [[ano, valor]];
      anos.forEach(function (item) {
        if (item.year < ano) return;
        fator *= 1 + item.pct / 100;
        pontos.push([item.year + 1, valor / fator]);
      });
      var equivalente = valor * fator;
      var acumulada = (fator - 1) * 100;
      var perdido = (1 - 1 / fator) * 100;
      saida.innerHTML =
        '<span>' + reais(valor) + ' do começo de ' + ano + ' equivalem a</span>' +
        '<strong class="ft-grande">' + reais(equivalente) + '</strong>' +
        '<span>em dezembro de ' + ultimo + '. Os preços subiram <strong>' + pct(acumulada) + '</strong>.</span>' +
        '<span class="ft-sub">Quem guardou ' + reais(valor) + ' no colchão perdeu <strong>' + pct(perdido) + '</strong> do poder de compra: ' +
        'hoje esse dinheiro compra o que ' + reais(valor / fator) + ' compravam em ' + ano + '.</span>';
      var meio = Math.round((ano + ultimo + 1) / 2);
      lugarGrafico.innerHTML = grafico({
        titulo: 'Poder de compra de ' + reais(valor) + ' guardados desde janeiro de ' + ano,
        descricao: 'A linha cai de ' + reais(valor) + ' em janeiro de ' + ano + ' para ' + reais(valor / fator) + ' em dezembro de ' + ultimo + '.',
        xMin: ano, xMax: ultimo + 1, yMax: valor,
        yTicks: [[0, 'R$ 0'], [valor / 2, reais(valor / 2).replace(/,00$/, '')], [valor, reais(valor).replace(/,00$/, '')]],
        xTicks: ultimo + 1 - ano >= 6 ? [[ano, 'jan/' + ano], [meio, String(meio)], [ultimo + 1, 'dez/' + ultimo]] : [[ano, 'jan/' + ano], [ultimo + 1, 'dez/' + ultimo]],
        series: [{ pontos: pontos }],
        area: true
      }) + '<p class="ft-legenda">Poder de compra de ' + reais(valor) + ' parados desde janeiro de ' + ano + '.</p>';
    }
    campoValor.addEventListener('input', calcular);
    campoAno.addEventListener('change', calcular);
    calcular();
  }

  /* ----- 6.4 Laboratório de hash (SHA-256) ----- */
  function montarHash(raiz) {
    var id = novoId('hash');
    var exemplos = ['Feliz Natal, família!', 'Feliz Natal, família?', 'Vovó paga 5.000 sats para Lucas'];
    raiz.innerHTML = cabecalho(raiz, '🔣', 'Laboratório de hash', 'Mude uma letra e veja o “código” SHA-256 virar outro.') +
      '<div class="ft-campo"><label for="' + id + '-texto">Digite qualquer frase (nunca as suas 12 palavras)</label>' +
      '<textarea id="' + id + '-texto" rows="3" spellcheck="false">' + esc(exemplos[0]) + '</textarea></div>' +
      '<div class="ft-chips" role="group" aria-label="Exemplos prontos">' +
      exemplos.map(function (t, i) { return '<button type="button" class="ft-chip" data-exemplo="' + i + '">' + esc(t) + '</button>'; }).join('') +
      '</div>' +
      '<p class="ft-rotulo" id="' + id + '-rotulo">Hash SHA-256 (64 caracteres)</p>' +
      '<p class="ft-hash" id="' + id + '-saida"></p>' +
      '<p class="ft-dica" id="' + id + '-resumo" aria-live="polite"></p>' +
      '<p class="ft-dica">Os caracteres <mark class="ft-mudou">destacados</mark> mudaram em relação ao hash anterior. ' +
      'Mesmo texto, mesmo hash, sempre. Uma letrinha diferente, e o hash vira outro por completo.</p>';
    var campo = document.getElementById(id + '-texto');
    var saida = document.getElementById(id + '-saida');
    var resumo = document.getElementById(id + '-resumo');
    var anterior = null, pedido = 0;

    function atualizar() {
      var meu = ++pedido;
      sha256Texto(campo.value).then(function (hash) {
        if (meu !== pedido) return;
        var mudou = 0, html = '';
        for (var i = 0; i < 64; i++) {
          var trocou = anterior !== null && anterior !== hash && anterior.charAt(i) !== hash.charAt(i);
          if (trocou) mudou++;
          if (i % 8 === 0) html += (i ? '</span> ' : '') + '<span class="ft-hash-grupo">';
          html += trocou ? '<mark class="ft-mudou">' + hash.charAt(i) + '</mark>' : hash.charAt(i);
        }
        saida.innerHTML = html + '</span>';
        if (anterior === null) resumo.textContent = 'Mude qualquer coisa no texto e compare.';
        else if (anterior === hash) resumo.textContent = 'O texto é o mesmo, então o hash também é o mesmo.';
        else resumo.textContent = mudou + ' de 64 caracteres mudaram. É o “efeito avalanche”.';
        anterior = hash;
      });
    }
    campo.addEventListener('input', atualizar);
    $$('[data-exemplo]', raiz).forEach(function (b) {
      b.addEventListener('click', function () { campo.value = exemplos[Number(b.getAttribute('data-exemplo'))]; atualizar(); });
    });
    atualizar();
  }

  /* ----- 6.5 Mini-minerador ----- */
  function montarMinerador(raiz) {
    var id = novoId('miner');
    var transacoesIniciais = 'Vovó paga 5.000 sats para Lucas\nTia Rosa paga 2.100 sats para Bia';
    var dificuldades = [1, 2, 3, 4];
    raiz.innerHTML = cabecalho(raiz, '⛏️', 'Mini-minerador', 'Minerar é procurar, no chute, um número (o nonce) que faça o hash do bloco começar com zeros.') +
      '<div class="ft-duas">' +
      '<fieldset class="ft-bloco"><legend><span aria-hidden="true">🧱</span> Bloco #<span id="' + id + '-altura">1</span></legend>' +
      '<p class="ft-rotulo">Hash do bloco anterior</p><p class="ft-hash ft-hash-pequeno" id="' + id + '-anterior"></p>' +
      '<div class="ft-campo"><label for="' + id + '-tx">Transações</label><textarea id="' + id + '-tx" rows="3" spellcheck="false">' + esc(transacoesIniciais) + '</textarea></div>' +
      '</fieldset>' +
      '<div>' +
      '<fieldset class="ft-campo"><legend>Dificuldade: quantos zeros no começo?</legend><div class="ft-opcoes">' +
      dificuldades.map(function (d) {
        return '<label class="ft-opcao"><input type="radio" name="' + id + '-dif" value="' + d + '"' + (d === 2 ? ' checked' : '') + '><span>' + d + '</span></label>';
      }).join('') +
      '</div><p class="ft-dica" id="' + id + '-media"></p></fieldset>' +
      '<div class="acoes ft-acoes"><button type="button" class="botao" id="' + id + '-botao"><span aria-hidden="true">⛏️</span> Minerar</button>' +
      '<button type="button" class="botao botao-secundario" id="' + id + '-proximo" hidden>Minerar o próximo bloco</button></div>' +
      '<dl class="ft-stats"><div class="ft-stat"><dt>Tentativas</dt><dd id="' + id + '-tentativas">0</dd></div>' +
      '<div class="ft-stat"><dt>Nonce (o chute)</dt><dd id="' + id + '-nonce">0</dd></div>' +
      '<div class="ft-stat"><dt>Velocidade</dt><dd id="' + id + '-vel">—</dd></div></dl>' +
      '</div></div>' +
      '<p class="ft-rotulo">Hash do bloco</p><p class="ft-hash" id="' + id + '-hash">—</p>' +
      '<p class="ft-status" id="' + id + '-status" aria-live="polite">Escolha a dificuldade e aperte “Minerar”.</p>';

    var el = function (s) { return document.getElementById(id + '-' + s); };
    var botao = el('botao'), proximo = el('proximo'), tx = el('tx'), status = el('status');
    var altura = 1, anteriorHash = '0'.repeat(64);
    var minerando = false, achado = false, nonce = 0, tentativas = 0, inicio = 0;
    var prefixo = null, anteriorHashAchado = null;

    function dificuldade() { var r = $('input[name="' + id + '-dif"]:checked', raiz); return r ? Number(r.value) : 2; }
    function zeros(hash) { var n = 0; while (n < hash.length && hash.charAt(n) === '0') n++; return n; }
    function mostrarHash(hash) {
      var z = Math.min(zeros(hash), dificuldade());
      el('hash').innerHTML = hash === '—' ? '—' : '<mark class="ft-zeros">' + hash.slice(0, z) + '</mark>' + hash.slice(z);
    }
    function mostrarMedia() { el('media').textContent = 'Em média, ~' + inteiro(Math.pow(16, dificuldade())) + ' tentativas. Cada zero a mais dá ~16 vezes mais trabalho.'; }
    function textoBloco() {
      return 'Bloco #' + altura + '\nAnterior: ' + anteriorHash + '\nTransações:\n' + tx.value.replace(/\r\n?/g, '\n').trim() + '\nNonce: ';
    }
    function mostrarNumeros() {
      el('tentativas').textContent = inteiro(tentativas);
      el('nonce').textContent = inteiro(nonce);
      var seg = (Date.now() - inicio) / 1000;
      el('vel').textContent = seg > 0.2 ? inteiro(tentativas / seg) + ' hashes/s' : '—';
    }
    function botaoMinerar(texto) { botao.innerHTML = texto; }
    function parar(mensagem) {
      minerando = false;
      botaoMinerar('<span aria-hidden="true">⛏️</span> ' + (tentativas > 0 && !achado ? 'Continuar' : 'Minerar'));
      if (mensagem) status.textContent = mensagem;
    }
    function zerar(mensagem) {
      minerando = false; achado = false; nonce = 0; tentativas = 0; prefixo = null;
      botao.disabled = false; proximo.hidden = true;
      botaoMinerar('<span aria-hidden="true">⛏️</span> Minerar');
      mostrarNumeros(); el('vel').textContent = '—';
      el('hash').textContent = '—';
      raiz.classList.remove('ft-sucesso');
      status.textContent = mensagem;
    }
    function passo() {
      if (!minerando) return;
      var dif = dificuldade(), hash = '', limite = Date.now() + 14;
      var s, i, bytes;
      do {
        s = String(nonce);
        bytes = new Uint8Array(prefixo.length + s.length);
        bytes.set(prefixo);
        for (i = 0; i < s.length; i++) bytes[prefixo.length + i] = s.charCodeAt(i);
        hash = sha256Hex(bytes);
        tentativas++;
        if (zeros(hash) >= dif) {
          achado = true; minerando = false;
          mostrarNumeros(); mostrarHash(hash);
          anteriorHashAchado = hash;
          botao.disabled = true; proximo.hidden = false;
          botaoMinerar('<span aria-hidden="true">✅</span> Bloco minerado');
          raiz.classList.add('ft-sucesso');
          status.innerHTML = '<strong>🎉 Achou!</strong> O nonce ' + inteiro(nonce) + ' deixou o hash com ' + dif + (dif === 1 ? ' zero' : ' zeros') +
            ' no começo, depois de ' + inteiro(tentativas) + ' tentativas. Na rede de verdade, quem acha primeiro ganha a recompensa.';
          if (window.B2M && window.B2M.celebrar) window.B2M.celebrar();
          return;
        }
        nonce++;
      } while (Date.now() < limite);
      mostrarNumeros(); mostrarHash(hash);
      setTimeout(passo, 0);
    }
    botao.addEventListener('click', function () {
      if (achado) return;
      if (minerando) { parar('Mineração parada. Aperte “Continuar” para seguir de onde parou.'); return; }
      if (!prefixo) { prefixo = utf8(textoBloco()); }
      if (tentativas === 0) inicio = Date.now();
      minerando = true;
      botaoMinerar('<span aria-hidden="true">⏹️</span> Parar');
      status.textContent = 'Minerando… tentando um nonce atrás do outro.';
      setTimeout(passo, 0);
    });
    proximo.addEventListener('click', function () {
      altura++; anteriorHash = anteriorHashAchado || anteriorHash;
      el('altura').textContent = altura;
      el('anterior').textContent = anteriorHash;
      zerar('Bloco #' + altura + ' pronto. Ele carrega o hash do bloco anterior: é isso que forma a “corrente de blocos”.');
      botao.focus();
    });
    tx.addEventListener('input', function () {
      if (achado) zerar('Você mudou uma transação, então o hash mudou e o bloco precisa ser minerado de novo. É por isso que ninguém consegue alterar o passado.');
      else if (tentativas > 0 || minerando) zerar('Transações mudaram: recomece a mineração.');
      prefixo = null;
    });
    $$('input[name="' + id + '-dif"]', raiz).forEach(function (r) {
      r.addEventListener('change', function () {
        mostrarMedia();
        if (minerando || tentativas > 0 || achado) zerar('Dificuldade mudou: recomece a mineração.');
      });
    });
    el('anterior').textContent = anteriorHash;
    mostrarMedia();
  }

  /* ----- 6.6 Dado de 20 faces (simulação didática) ----- */
  function montarDado(raiz) {
    var id = novoId('dado');
    var ALVO = 32; // 32 dígitos hexadecimais = 128 bits
    raiz.innerHTML = cabecalho(raiz, '🎲', 'Dado da entropia', 'Veja como um dado de 20 faces junta os 128 bits de sorte de uma carteira.') +
      '<div class="aviso aviso-cuidado ft-aviso-grande"><p class="aviso-titulo">Só para aprender</p>' +
      '<p><strong>Simulação didática: não gera palavras e nunca deve ser usada para criar uma carteira de verdade.</strong> ' +
      'Carteira de verdade se cria offline, com um dado físico, seguindo o kit da cerimônia.</p></div>' +
      '<ul class="ft-regras" aria-label="Regra do dado">' +
      '<li><strong>1 a 9</strong> → 1 a 9</li><li><strong>10</strong> → 0</li><li><strong>11 a 16</strong> → A a F</li><li><strong>17 a 20</strong> → rola de novo</li></ul>' +
      '<div class="ft-dado-linha">' +
      '<div class="ft-dado-face" id="' + id + '-face" aria-hidden="true">?</div>' +
      '<div class="acoes ft-acoes"><button type="button" class="botao" id="' + id + '-rolar"><span aria-hidden="true">🎲</span> Rolar o dado</button>' +
      '<button type="button" class="botao botao-secundario" id="' + id + '-zerar">Recomeçar</button></div>' +
      '</div>' +
      '<p class="ft-status" id="' + id + '-status" aria-live="polite">Aperte “Rolar o dado”.</p>' +
      '<p class="ft-rotulo" id="' + id + '-rot-bits">Bits juntados: <span id="' + id + '-bits">0</span> de 128</p>' +
      '<div class="barra" role="progressbar" aria-labelledby="' + id + '-rot-bits" aria-valuemin="0" aria-valuemax="128" aria-valuenow="0" id="' + id + '-barra"><div class="barra-preenchida" style="width:0%"></div></div>' +
      '<div class="ft-slots" id="' + id + '-slots" aria-hidden="true"></div>' +
      '<p class="ft-dica" id="' + id + '-contas">Rolagens: 0 · Descartadas: 0</p>';
    var el = function (s) { return document.getElementById(id + '-' + s); };
    var digitos = [], rolagens = 0, descartadas = 0;

    function paraHex(face) { return face === 10 ? '0' : face < 10 ? String(face) : face <= 16 ? 'ABCDEF'.charAt(face - 11) : null; }
    function desenhar() {
      var html = '';
      for (var i = 0; i < ALVO; i++) html += '<span class="ft-slot' + (digitos[i] ? ' cheio' : '') + '">' + (digitos[i] || '') + '</span>';
      el('slots').innerHTML = html;
      var bits = digitos.length * 4;
      el('bits').textContent = bits;
      el('barra').setAttribute('aria-valuenow', bits);
      el('barra').firstChild.style.width = (bits / 128 * 100) + '%';
      el('contas').textContent = 'Rolagens: ' + rolagens + ' · Descartadas: ' + descartadas;
      el('rolar').disabled = digitos.length >= ALVO;
    }
    el('rolar').addEventListener('click', function () {
      if (digitos.length >= ALVO) return;
      var face = aleatorio(20) + 1;
      var hex = paraHex(face);
      rolagens++;
      var f = el('face');
      f.textContent = face;
      f.classList.remove('ft-rolou'); void f.offsetWidth; f.classList.add('ft-rolou');
      f.classList.toggle('ft-descartada', hex === null);
      var msg;
      if (hex === null) { descartadas++; msg = 'Saiu ' + face + ': descarta e rola de novo.'; }
      else { digitos.push(hex); msg = 'Saiu ' + face + ': vira o dígito ' + hex + '. ' + digitos.length + ' de ' + ALVO + ' dígitos.'; }
      if (digitos.length >= ALVO) {
        msg = 'Pronto: 32 dígitos = 128 bits de pura sorte, em ' + rolagens + ' rolagens. Numa carteira de verdade, isso viraria as 12 palavras, mas só offline, na cerimônia. Aqui nenhuma palavra é gerada.';
      }
      el('status').textContent = msg;
      desenhar();
    });
    el('zerar').addEventListener('click', function () {
      digitos = []; rolagens = 0; descartadas = 0;
      el('face').textContent = '?'; el('face').classList.remove('ft-descartada');
      el('status').textContent = 'Tudo zerado. Aperte “Rolar o dado”.';
      desenhar();
      el('rolar').focus();
    });
    desenhar();
  }

  /* ----- 6.7 Golpe ou não? ----- */
  var CANAIS = {
    whatsapp: ['💬', 'WhatsApp'], instagram: ['📸', 'Instagram'], email: ['✉️', 'E-mail'], sms: ['📱', 'SMS'],
    telefone: ['📞', 'Ligação'], site: ['🌐', 'Site'], pessoalmente: ['🧑‍🤝‍🧑', 'Pessoalmente'], app: ['🔔', 'Notificação de app']
  };
  function veredito(certas, total) {
    var p = total ? certas / total : 0;
    if (total && certas === total) return ['🏆', 'Faro de detetive!', 'Você acertou tudo. Continue desconfiado assim: golpista conta com a pressa e com a vergonha de perguntar.'];
    if (p >= 0.75) return ['🕵️', 'Mandou muito bem!', 'Quase gabaritou. Releia os sinais das que errou: são esses detalhes que os golpistas usam.'];
    if (p >= 0.5) return ['🤔', 'Bom começo, mas atenção', 'Golpe bem feito parece de verdade. Na dúvida, não clique, não pague e pergunte para alguém de confiança.'];
    return ['🛟', 'Ainda bem que foi só um treino', 'Releia as explicações e jogue de novo. A regra de ouro: ninguém legítimo pede as suas 12 palavras.'];
  }
  function montarGolpes(raiz) {
    var dados = window.B2M_GOLPES;
    if (!dados || !dados.length) { faltaDados(raiz, 'golpes-dados.js'); return; }
    var limite = parseInt(raiz.getAttribute('data-limite'), 10);
    var id = novoId('golpe');
    var lista, i, certas;
    raiz.innerHTML = cabecalho(raiz, '🛡️', 'Golpe ou não?', 'Leia a situação e decida. Depois veja os sinais que entregam o golpe.') +
      '<div id="' + id + '-palco"></div>';
    var palco = document.getElementById(id + '-palco');

    function comecar() {
      lista = embaralhar(dados);
      if (limite > 0) lista = lista.slice(0, limite);
      i = 0; certas = 0;
      mostrarSituacao(false);
    }
    function mostrarSituacao(focar) {
      var g = lista[i];
      var canal = CANAIS[g.channel] || ['💬', 'Mensagem'];
      palco.innerHTML =
        '<p class="ft-placar" id="' + id + '-placar" tabindex="-1">Situação ' + (i + 1) + ' de ' + lista.length + ' · Acertos: ' + certas + '</p>' +
        '<div class="ft-bolha ft-canal-' + esc(g.channel) + '">' +
        '<p class="ft-canal"><span aria-hidden="true">' + canal[0] + '</span> ' + canal[1] + '</p>' +
        (g.from ? '<p class="ft-de">De: <strong>' + esc(g.from) + '</strong></p>' : '') +
        '<p class="ft-msg">' + esc(g.message) + '</p></div>' +
        '<div class="acoes ft-acoes" role="group" aria-label="Sua resposta">' +
        '<button type="button" class="botao botao-perigo" data-resposta="golpe"><span aria-hidden="true">🚨</span> É golpe</button>' +
        '<button type="button" class="botao botao-secundario" data-resposta="legitimo"><span aria-hidden="true">✅</span> Parece legítimo</button></div>' +
        '<div class="ft-retorno" id="' + id + '-retorno" tabindex="-1" hidden></div>';
      $$('[data-resposta]', palco).forEach(function (b) {
        b.addEventListener('click', function () { responder(b.getAttribute('data-resposta') === 'golpe'); });
      });
      if (focar) document.getElementById(id + '-placar').focus();
    }
    function responder(disseGolpe) {
      var g = lista[i];
      var acertou = disseGolpe === !!g.isScam;
      if (acertou) certas++;
      $$('[data-resposta]', palco).forEach(function (b) { b.disabled = true; });
      document.getElementById(id + '-placar').textContent = 'Situação ' + (i + 1) + ' de ' + lista.length + ' · Acertos: ' + certas;
      var ultimo = i === lista.length - 1;
      var r = document.getElementById(id + '-retorno');
      r.className = 'ft-retorno ' + (acertou ? 'certo' : 'errado');
      r.innerHTML = '<p class="ft-retorno-titulo">' + (acertou ? '✅ Acertou!' : '❌ Não foi dessa vez.') + ' ' + (g.isScam ? 'Era golpe.' : 'Era legítimo.') + '</p>' +
        '<p>' + esc(g.explanation) + '</p>' +
        (g.signals && g.signals.length ? '<p class="ft-rotulo">' + (g.isScam ? 'Sinais de golpe:' : 'Por que parece legítimo:') + '</p><ul>' +
          g.signals.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' : '') +
        '<div class="acoes"><button type="button" class="botao" id="' + id + '-seguir">' + (ultimo ? 'Ver resultado' : 'Próxima situação <span aria-hidden="true">→</span>') + '</button></div>';
      r.hidden = false;
      r.focus();
      document.getElementById(id + '-seguir').addEventListener('click', function () {
        if (ultimo) { mostrarFinal(); return; }
        i++; mostrarSituacao(true);
      });
    }
    function mostrarFinal() {
      var v = veredito(certas, lista.length);
      palco.innerHTML = '<div class="ft-final" id="' + id + '-final" tabindex="-1">' +
        '<p class="ft-final-emoji" aria-hidden="true">' + v[0] + '</p>' +
        '<p class="ft-nome">' + v[1] + '</p>' +
        '<p class="ft-grande">Você acertou ' + certas + ' de ' + lista.length + '</p>' +
        '<p>' + v[2] + '</p>' +
        '<div class="acoes ft-acoes-centro"><button type="button" class="botao" id="' + id + '-denovo">Jogar de novo</button></div></div>';
      document.getElementById(id + '-final').focus();
      document.getElementById(id + '-denovo').addEventListener('click', function () { comecar(); document.getElementById(id + '-placar').focus(); });
      if (certas === lista.length && window.B2M && window.B2M.celebrar) window.B2M.celebrar();
    }
    comecar();
  }

  /* ----- 6.8 Anatomia de um endereço ----- */
  var PEDACOS_ENDERECO = [
    { classe: 'hrp', texto: 'bc', nome: 'Rede Bitcoin', texto2: '“bc” quer dizer “Bitcoin” (a rede principal, a do dinheiro de verdade). Endereços de teste começam com “tb”. É a parte “legível por humanos”.' },
    { classe: 'sep', texto: '1', nome: 'Separador', texto2: 'O “1” só separa a parte legível (“bc”) dos dados. Por isso o resto do endereço nem usa o número 1.' },
    { classe: 'ver', texto: 'q', nome: 'Versão 0 (SegWit nativo)', texto2: 'Neste alfabeto, “q” vale zero: é a versão 0 do SegWit, o formato “bc1q…”. É o tipo de endereço das carteiras do presente, com taxas menores que os formatos antigos.' },
    { classe: 'dados', texto: null, nome: 'Os dados (a “impressão digital” da chave)', texto2: 'Estes 32 caracteres guardam um resumo (hash) da chave pública. Quem tem a chave privada correspondente consegue gastar o que chega aqui. O endereço é público; as 12 palavras, jamais.' },
    { classe: 'check', texto: null, nome: 'Checksum (dígito verificador)', texto2: 'Os 6 últimos caracteres são uma conta feita com todo o resto, como o dígito verificador do CPF. Se você errar uma letra ao digitar, a conta não fecha e a carteira recusa o endereço antes de enviar.' }
  ];
  var PREFIXOS = [
    ['1…', 'Legado (P2PKH)', 'O formato original, desde 2009. Ainda funciona, mas as taxas são maiores.'],
    ['3…', 'Script (P2SH)', 'Usado para regras especiais, como carteiras com várias assinaturas (multisig).'],
    ['bc1q…', 'SegWit nativo (bech32)', 'O padrão da maioria das carteiras modernas: taxas menores e checksum que pega erro de digitação. É o das carteiras do presente.', true],
    ['bc1p…', 'Taproot (bech32m)', 'O formato mais novo (ativado em 2021), com mais privacidade e flexibilidade. Nem toda carteira usa ainda.']
  ];
  function montarEndereco(raiz) {
    var id = novoId('end');
    var e = ENDERECO_EXEMPLO;
    PEDACOS_ENDERECO[3].texto = e.slice(4, -6);
    PEDACOS_ENDERECO[4].texto = e.slice(-6);
    raiz.innerHTML = cabecalho(raiz, '🔍', 'Anatomia de um endereço', 'Toque em cada pedaço do endereço para ver o que ele quer dizer.') +
      '<div class="ft-endereco" role="group" aria-label="Endereço de exemplo, dividido em 5 pedaços">' +
      PEDACOS_ENDERECO.map(function (p, n) {
        return '<button type="button" class="ft-seg ft-seg-' + p.classe + '" data-pedaco="' + n + '" aria-pressed="' + (n === 0) + '">' +
          p.texto + '<span class="sr-only">: ' + esc(p.nome) + '</span></button>';
      }).join('') + '</div>' +
      '<div class="ft-saida ft-seg-info" id="' + id + '-info" aria-live="polite"></div>' +
      '<p class="ft-dica"><span aria-hidden="true">⚠️</span> Este é um endereço de exemplo público, tirado da especificação oficial (BIP 84). Serve só para estudar: <strong>nunca envie dinheiro para ele.</strong></p>' +
      '<p class="ft-rotulo">Os começos mais comuns</p><ul class="ft-prefixos">' +
      PREFIXOS.map(function (p) {
        return '<li' + (p[3] ? ' class="ft-destaque"' : '') + '><code>' + p[0] + '</code> <strong>' + p[1] + '</strong>' +
          (p[3] ? ' <span class="selo selo-laranja">o das carteiras do presente</span>' : '') + '<br><span>' + p[2] + '</span></li>';
      }).join('') + '</ul>' +
      '<p class="ft-dica"><span aria-hidden="true">💡</span> Antes de enviar, confira com calma o começo e o fim do endereço e, na primeira vez, mande um valor pequeno de teste.</p>';
    var info = document.getElementById(id + '-info');
    function escolher(n) {
      $$('[data-pedaco]', raiz).forEach(function (b) { b.setAttribute('aria-pressed', String(Number(b.getAttribute('data-pedaco')) === n)); });
      var p = PEDACOS_ENDERECO[n];
      info.innerHTML = '<p class="ft-nome"><code class="ft-seg-' + p.classe + '">' + esc(p.texto) + '</code> ' + esc(p.nome) + '</p><p>' + esc(p.texto2) + '</p>';
    }
    $$('[data-pedaco]', raiz).forEach(function (b) {
      b.addEventListener('click', function () { escolher(Number(b.getAttribute('data-pedaco'))); });
    });
    escolher(0);
  }

  /* ----- 6.9 Simulador de taxas ----- */
  function vbytes(entradas, saidas) { return Math.ceil(10.5 + 68 * entradas + 31 * saidas); }
  function montarTaxas(raiz) {
    var id = novoId('taxa');
    var cenarios = [
      { nome: 'Pagar 1 pessoa', desc: '1 entrada e 2 saídas: o pagamento e o seu troco.', entradas: 1, saidas: 2, pessoas: 1 },
      { nome: 'Presente da família', desc: '1 transação com 7 destinos (um para cada pessoa) + o troco.', entradas: 1, saidas: 8, pessoas: 7 }
    ];
    var atalhos = [[5, 'sem pressa'], [20, 'normal'], [50, 'com pressa']];
    raiz.innerHTML = cabecalho(raiz, '🧾', 'Simulador de taxas', 'Quanto custa enviar, e por que juntar vários envios numa transação só economiza.') +
      '<fieldset class="ft-campo"><legend>O que você quer enviar?</legend><div class="ft-cenarios">' +
      cenarios.map(function (c, n) {
        return '<label class="ft-cenario"><input type="radio" name="' + id + '-cen" value="' + n + '"' + (n === 0 ? ' checked' : '') + '>' +
          '<span><strong>' + c.nome + '</strong><small>' + c.desc + '</small></span></label>';
      }).join('') + '</div></fieldset>' +
      '<div class="ft-campo"><label for="' + id + '-taxa">Taxa da rede (sat/vB)</label>' +
      '<input id="' + id + '-taxa" type="text" inputmode="decimal" autocomplete="off" value="20" aria-describedby="' + id + '-taxa-dica ' + id + '-erro">' +
      '<p class="ft-dica" id="' + id + '-taxa-dica">“Sats por vbyte”: o preço de cada pedacinho da transação. Muda com o movimento da rede; veja o valor de agora no <a href="' + URL_MEMPOOL + '" target="_blank" rel="noopener noreferrer">mempool.space<span class="sr-only"> (abre em outra aba)</span></a>.</p></div>' +
      '<div class="ft-chips" role="group" aria-label="Taxas de exemplo">' +
      atalhos.map(function (a) { return '<button type="button" class="ft-chip" data-taxa="' + a[0] + '">' + a[0] + ' sat/vB <small>(' + a[1] + ')</small></button>'; }).join('') + '</div>' +
      '<p class="ft-erro" id="' + id + '-erro"></p>' +
      '<output class="ft-saida" id="' + id + '-saida" aria-live="polite"></output>' +
      htmlCampoPreco(id + '-preco') +
      '<p class="ft-dica">Conta usada (carteiras bc1q): vbytes ≈ 10,5 + 68 × entradas + 31 × saídas, arredondado para cima. ' +
      'O valor enviado não muda a taxa: mandar 1.000 sats ou 1 bitcoin custa o mesmo.</p>';
    var campoTaxa = document.getElementById(id + '-taxa');
    var erro = document.getElementById(id + '-erro');
    var saida = document.getElementById(id + '-saida');

    function emReais(sats) { return preco.brl > 0 ? ' ≈ ' + reais(sats / SATS_POR_BTC * preco.brl) : ''; }
    function calcular() {
      var r = $('input[name="' + id + '-cen"]:checked', raiz);
      var c = cenarios[r ? Number(r.value) : 0];
      var taxa = lerNumero(campoTaxa.value);
      if (taxa === null || taxa <= 0) {
        if (campoTaxa.value.trim() !== '') { campoTaxa.setAttribute('aria-invalid', 'true'); erro.textContent = 'Não entendi essa taxa. Use um número como 5, 20 ou 1,5.'; }
        saida.textContent = 'Digite a taxa em sat/vB.';
        return;
      }
      campoTaxa.removeAttribute('aria-invalid'); erro.textContent = '';
      $$('[data-taxa]', raiz).forEach(function (b) { b.setAttribute('aria-pressed', String(Number(b.getAttribute('data-taxa')) === taxa)); });
      var tam = vbytes(c.entradas, c.saidas);
      var sats = Math.ceil(tam * taxa);
      var html = '<span>Taxa estimada</span><strong class="ft-grande">' + inteiro(sats) + ' sats' + emReais(sats) + '</strong>' +
        '<span>Tamanho: ~' + inteiro(tam) + ' vbytes × ' + numero(taxa, 0, 2) + ' sat/vB (' + c.entradas + ' entrada, ' + c.saidas + ' saídas)</span>';
      if (c.pessoas > 1) {
        var umaTx = vbytes(1, 2);
        var separadas = Math.ceil(umaTx * c.pessoas * taxa);
        var economia = (1 - sats / separadas) * 100;
        html += '<span class="ft-sub">Se fossem ' + c.pessoas + ' transações separadas: ' + c.pessoas + ' × ' + umaTx + ' = ' + inteiro(umaTx * c.pessoas) +
          ' vbytes → ' + inteiro(separadas) + ' sats' + emReais(separadas) + '. Juntar tudo numa só economiza <strong>' + numero(economia, 0, 0) + '%</strong>.</span>';
      }
      if (!(preco.brl > 0)) html += '<span class="ft-sub">Para ver em reais, preencha o preço do bitcoin logo abaixo.</span>';
      saida.innerHTML = html;
    }
    campoTaxa.addEventListener('input', calcular);
    $$('input[name="' + id + '-cen"]', raiz).forEach(function (r) { r.addEventListener('change', calcular); });
    $$('[data-taxa]', raiz).forEach(function (b) {
      b.addEventListener('click', function () { campoTaxa.value = b.getAttribute('data-taxa'); calcular(); });
    });
    ligarCampoPreco(id + '-preco');
    ouvintesPreco.push(calcular);
    calcular();
    buscarPreco();
  }

  /* ----- 6.10 Oferta (21 milhões) e halving ----- */
  var BLOCOS_POR_ERA = 210000;
  var MS_POR_BLOCO = 600000;  // 10 minutos (~144 blocos por dia)
  var ANCORAS = [[0, '2009-01-03'], [210000, '2012-11-28'], [420000, '2016-07-09'], [630000, '2020-05-11'], [840000, '2024-04-20']];
  function msDe(dia) { return Date.parse(dia + 'T12:00:00Z'); }
  function recompensaSats(altura) { var era = Math.floor(altura / BLOCOS_POR_ERA); return era >= 64 ? 0 : Math.floor(5000000000 / Math.pow(2, era)); }
  function ofertaSats(altura) { // total criado do bloco 0 até "altura" (inclusive)
    var resta = altura + 1, total = 0, era = 0;
    while (resta > 0 && era < 64) { var n = Math.min(resta, BLOCOS_POR_ERA); total += n * Math.floor(5000000000 / Math.pow(2, era)); resta -= n; era++; }
    return total;
  }
  function alturaEstimada(ms) { // pela data: bloco 840.000 em 20/04/2024 + ~144 blocos por dia
    var ultima = ANCORAS[ANCORAS.length - 1];
    if (ms >= msDe(ultima[1])) return ultima[0] + Math.floor((ms - msDe(ultima[1])) / MS_POR_BLOCO);
    for (var i = 1; i < ANCORAS.length; i++) {
      var a = ANCORAS[i - 1], b = ANCORAS[i];
      if (ms <= msDe(b[1])) return Math.max(0, Math.floor(a[0] + (ms - msDe(a[1])) / (msDe(b[1]) - msDe(a[1])) * (b[0] - a[0])));
    }
    return 0;
  }
  function dataDaAltura(altura) {
    var ultima = ANCORAS[ANCORAS.length - 1];
    return msDe(ultima[1]) + (altura - ultima[0]) * MS_POR_BLOCO;
  }
  function anoDe(ms) { return 1970 + ms / (365.2425 * 86400000); }
  function infoHalving() {
    var agora = Date.now();
    var altura = alturaEstimada(agora);
    var era = Math.floor(altura / BLOCOS_POR_ERA);
    var proxima = (era + 1) * BLOCOS_POR_ERA;
    return {
      agora: agora, altura: altura, era: era, proxima: proxima, faltam: proxima - altura,
      progresso: (altura - era * BLOCOS_POR_ERA) / BLOCOS_POR_ERA,
      data: agora + (proxima - altura) * MS_POR_BLOCO,
      atual: recompensaSats(altura) / SATS_POR_BTC, depois: recompensaSats(proxima) / SATS_POR_BTC
    };
  }
  function htmlHalving(h) {
    var rot = novoId('halving');
    var dias = Math.round((h.data - h.agora) / 86400000);
    return '<dl class="ft-stats">' +
      '<div class="ft-stat"><dt>Próximo halving (o ' + (h.era + 1) + 'º)</dt><dd>bloco ' + inteiro(h.proxima) + '</dd></div>' +
      '<div class="ft-stat"><dt>Faltam (estimativa)</dt><dd>~' + inteiro(h.faltam) + ' blocos</dd></div>' +
      '<div class="ft-stat"><dt>Data provável</dt><dd>' + mesAno(h.data) + '</dd></div>' +
      '<div class="ft-stat"><dt>Recompensa por bloco</dt><dd>' + btc(h.atual) + ' → ' + btc(h.depois) + ' BTC</dd></div>' +
      '</dl>' +
      '<p class="ft-rotulo" id="' + rot + '">Era atual: ' + pct(h.progresso * 100) + ' concluída</p>' +
      '<div class="barra" role="progressbar" aria-labelledby="' + rot + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(h.progresso * 100) + '">' +
      '<div class="barra-preenchida" style="width:' + (h.progresso * 100).toFixed(1) + '%"></div></div>' +
      '<p class="ft-dica">Mais ou menos daqui a ' + inteiro(dias) + ' dias. A cada 210.000 blocos (~4 anos), a recompensa dos mineradores cai pela metade: ' +
      'é o “halving”. Altura estimada pela data do seu aparelho (~144 blocos por dia), sem internet; pode variar alguns dias.</p>';
  }
  function montarHalving(raiz) {
    raiz.innerHTML = cabecalho(raiz, '⏳', 'Contagem do halving', 'Quanto falta para a recompensa dos mineradores cair pela metade.') + htmlHalving(infoHalving());
  }
  function montarOferta(raiz) {
    var h = infoHalving();
    var pontos = [];
    for (var era = 0; era <= 33; era++) {
      var alt = era * BLOCOS_POR_ERA;
      var ms = era < ANCORAS.length ? msDe(ANCORAS[era][1]) : dataDaAltura(alt);
      pontos.push([anoDe(ms), era === 0 ? 0 : ofertaSats(alt - 1) / SATS_POR_BTC]);
    }
    var anoHoje = anoDe(h.agora);
    var ofertaHoje = ofertaSats(h.altura) / SATS_POR_BTC;
    var passado = pontos.filter(function (p) { return p[0] < anoHoje; }).concat([[anoHoje, ofertaHoje]]);
    var futuro = [[anoHoje, ofertaHoje]].concat(pontos.filter(function (p) { return p[0] > anoHoje; }));
    var milhoes = function (v) { return numero(v / 1e6, 2, 2) + ' milhões'; };
    raiz.innerHTML = cabecalho(raiz, '📈', 'Os 21 milhões', 'Quantos bitcoins existem e como a criação vai diminuindo até ~2140.') +
      grafico({
        titulo: 'Bitcoins criados ao longo do tempo, de 2009 a 2140',
        descricao: 'A curva sobe rápido nos primeiros anos e vai achatando a cada halving, chegando perto de 21 milhões por volta de 2140. Hoje são cerca de ' + milhoes(ofertaHoje) + '.',
        xMin: 2009, xMax: 2141, yMax: 22500000,
        yTicks: [[0, '0'], [7000000, '7 mi'], [14000000, '14 mi']],
        xTicks: [[2009, '2009'], [2040, '2040'], [2070, '2070'], [2100, '2100'], [2141, '2140']],
        linhasH: [[21000000, '21 milhões (o limite)']],
        series: [{ pontos: passado }, { pontos: futuro, classe: 'ft-g-futuro' }],
        area: true,
        marcador: { x: anoHoje, y: ofertaHoje, rotulo: 'hoje' }
      }) +
      '<p class="ft-legenda">Linha cheia: o que já foi criado. Tracejada: o que ainda vai ser criado.</p>' +
      '<output class="ft-saida"><span>Hoje (estimativa) já existem cerca de</span><strong class="ft-grande">' + milhoes(ofertaHoje) + ' de BTC</strong>' +
      '<span>' + pct(ofertaHoje / 21000000 * 100) + ' de todos os bitcoins que um dia vão existir. O resto sai cada vez mais devagar, até ~2140.</span></output>' +
      htmlHalving(h);
  }

  /* ----- 6.11 Lista de recursos (livros, sites, documentários) ----- */
  var TIPOS = { site: ['🌐', 'Site'], ferramenta: ['🧰', 'Ferramenta'], livro: ['📖', 'Livro'], documentario: ['🎬', 'Documentário'] };
  var NIVEIS = { iniciante: 'Iniciante', intermediario: 'Intermediário', avancado: 'Avançado' };
  function montarRecursos(raiz) {
    var dados = window.B2M_RECURSOS;
    if (!dados || !dados.length) { faltaDados(raiz, 'recursos-dados.js'); return; }
    function filtro(attr) { var v = (raiz.getAttribute(attr) || '').trim(); return v ? v.split(',').map(function (x) { return x.trim(); }) : null; }
    var niveis = filtro('data-nivel'), tipos = filtro('data-tipo');
    var lista = dados.filter(function (r) {
      return (!niveis || niveis.indexOf(r.level) !== -1) && (!tipos || tipos.indexOf(r.kind) !== -1);
    });
    if (!lista.length) { raiz.innerHTML = '<p class="ft-dica">Nenhum recurso com esse filtro.</p>'; return; }
    raiz.innerHTML = '<ul class="ft-recursos">' + lista.map(function (r) {
      var t = TIPOS[r.kind] || ['🔗', 'Link'];
      return '<li class="cartao ft-recurso">' +
        '<p class="ft-recurso-tipo"><span aria-hidden="true">' + t[0] + '</span> ' + t[1] + '</p>' +
        '<h3><a href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">' + esc(r.title) +
        '<span class="sr-only"> (abre em outra aba)</span> <span aria-hidden="true">↗</span></a></h3>' +
        '<p>' + esc(r.description) + '</p>' +
        '<p class="ft-selos"><span class="selo">' + (r.language === 'pt' ? 'Em português' : 'Em inglês') + '</span>' +
        (NIVEIS[r.level] ? '<span class="selo">' + NIVEIS[r.level] + '</span>' : '') +
        (r.free ? '<span class="selo selo-verde">Gratuito</span>' : '') + '</p></li>';
    }).join('') + '</ul>';
  }

  /* =====================================================================
     7. Montagem: acha as <div data-ferramenta> e coloca cada ferramenta.
     ===================================================================== */
  var FERRAMENTAS = {
    'calculadora-sats': montarCalculadora, 'preco': montarPreco, 'inflacao': montarInflacao, 'hash': montarHash,
    'minerador': montarMinerador, 'dado': montarDado, 'golpe-ou-nao': montarGolpes, 'endereco': montarEndereco,
    'taxas': montarTaxas, 'oferta': montarOferta, 'halving': montarHalving
  };
  // Outros nomes que também funcionam (para ninguém errar).
  var APELIDOS = {
    'calculadora': 'calculadora-sats', 'sats': 'calculadora-sats', 'preco-bitcoin': 'preco', 'mercado': 'preco',
    'golpe': 'golpe-ou-nao', 'golpes': 'golpe-ou-nao', 'mineracao': 'minerador', 'mini-minerador': 'minerador',
    'd20': 'dado', 'entropia': 'dado', 'enderecos': 'endereco', 'taxa': 'taxas', 'oferta-21-milhoes': 'oferta', 'supply': 'oferta'
  };

  function montarTodas() {
    injetarEstilo();
    $$('[data-ferramenta]').forEach(function (el) {
      if (el.getAttribute('data-montada')) return;
      var nome = (el.getAttribute('data-ferramenta') || '').trim().toLowerCase();
      nome = APELIDOS[nome] || nome;
      var montar = FERRAMENTAS[nome];
      el.setAttribute('data-montada', 'sim');
      if (!montar) { el.hidden = true; return; }
      el.classList.add('ft', 'cartao', 'ft-f-' + nome);
      try { montar(el); } catch (erro) { el.hidden = true; if (window.console) console.error('Ferramenta "' + nome + '" falhou:', erro); }
    });
    $$('[data-recursos]').forEach(function (el) {
      if (el.getAttribute('data-montada')) return;
      el.setAttribute('data-montada', 'sim');
      try { montarRecursos(el); } catch (erro) { if (window.console) console.error('Lista de recursos falhou:', erro); }
    });
  }

  /* =====================================================================
     8. Visual das ferramentas (usa as cores do estilo.css, inclusive no
        modo escuro). Para mudar cores gerais, mexa no estilo.css.
     ===================================================================== */
  function injetarEstilo() {
    if (document.getElementById('ft-estilo')) return;
    var css = [
      '.ft{display:block;min-width:0}',
      '.ft [hidden]{display:none!important}',
      '.ft + .ft{margin-top:1.5rem}',
      '.ft p{margin:0 0 .75rem}',
      '.ft-cabeca{display:flex;gap:.9rem;align-items:flex-start;margin-bottom:1.25rem}',
      '.ft-emoji{flex:none;display:grid;place-items:center;width:3.25rem;height:3.25rem;border-radius:1rem;background:var(--superficie-2);border:1px solid var(--borda);font-size:1.75rem;line-height:1}',
      '.ft .ft-nome{font-family:var(--fonte-titulo);font-weight:800;font-size:1.35rem;line-height:1.2;margin:0 0 .2rem}',
      '.ft .ft-desc{color:var(--suave);margin:0}',
      '.ft-campo{display:grid;gap:.35rem;margin:0 0 1rem;min-width:0}',
      'fieldset.ft-campo,.ft fieldset{border:0;padding:0;margin:0 0 1rem;min-width:0}',
      '.ft label,.ft legend,.ft .ft-rotulo{font-weight:800}',
      '.ft legend{padding:0;margin-bottom:.4rem}',
      '.ft .ft-rotulo{margin:0 0 .35rem}',
      '.ft input[type=text],.ft select,.ft textarea{font:inherit;font-size:1.0625rem;min-height:48px;padding:.6rem 1rem;border-radius:1rem;border:2px solid var(--borda-forte);background:var(--fundo);color:var(--texto);width:100%;max-width:100%}',
      '.ft textarea{min-height:5.5rem;resize:vertical;line-height:1.5}',
      '.ft input:focus-visible,.ft select:focus-visible,.ft textarea:focus-visible{outline:3px solid var(--foco);outline-offset:2px;border-color:var(--foco)}',
      '.ft [aria-invalid=true]{border-color:var(--perigo)}',
      '.ft .ft-dica{font-size:.9375rem;color:var(--suave)}',
      '.ft .ft-erro{color:var(--perigo);font-weight:700}',
      '.ft .ft-erro:empty{display:none}',
      '.ft-linha{display:grid;gap:0 1rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,12rem),1fr))}',
      '.ft-duas{display:grid;gap:1.25rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,19rem),1fr));align-items:start}',
      '.ft-chips{display:flex;flex-wrap:wrap;gap:.5rem;margin:0 0 1rem}',
      '.ft-chip{font:inherit;font-weight:800;font-size:.95rem;min-height:44px;padding:.4rem .95rem;border-radius:999px;border:2px solid var(--borda-forte);background:var(--superficie);color:var(--texto);cursor:pointer;text-align:left}',
      '.ft-chip:hover{border-color:var(--laranja)}',
      '.ft-chip small{font-weight:700;color:var(--suave)}',
      '.ft-chip[aria-pressed=true]{border-color:var(--destaque);background:var(--superficie-2);box-shadow:inset 0 0 0 1px var(--destaque)}',
      '.ft-chip[aria-pressed=true]::before{content:"✓ "}',
      '.ft-saida{display:flex;flex-direction:column;gap:.35rem;background:var(--superficie-2);border:1px solid var(--borda);border-radius:1.25rem;padding:1rem 1.25rem;margin:0 0 1rem;font-size:1.0625rem}',
      '.ft .ft-grande{display:block;font-family:var(--fonte-titulo);font-size:clamp(1.45rem,1.15rem + 1.4vw,2.1rem);font-weight:800;line-height:1.15;overflow-wrap:anywhere;margin:0}',
      '.ft-sub{color:var(--suave);font-size:.975rem}',
      '.ft-alerta{color:var(--perigo);font-weight:800}',
      '.ft-hash{font-family:var(--fonte-mono);font-size:1rem;line-height:1.8;background:var(--superficie-2);border:1px solid var(--borda);border-radius:1rem;padding:.75rem 1rem;overflow-wrap:anywhere;word-break:break-all}',
      '.ft-hash-pequeno{font-size:.85rem;line-height:1.5}',
      '.ft-hash-grupo{display:inline-block;margin-right:.1em}',
      '.ft mark.ft-mudou,.ft mark.ft-zeros{background:#ffe2b8;color:#1b1530;border-radius:.2rem;font-weight:800;text-decoration:underline;text-underline-offset:.2em}',
      '.ft mark.ft-zeros{background:#c6f6df;color:#064e3b}',
      '.dark .ft mark.ft-mudou{background:rgb(247 147 26 / .32);color:#fff}',
      '.dark .ft mark.ft-zeros{background:rgb(52 211 153 / .28);color:#fff}',
      '.ft-opcoes{display:flex;flex-wrap:wrap;gap:.5rem}',
      '.ft-opcao{position:relative}',
      '.ft-opcao input,.ft-cenario input{position:absolute;opacity:0;width:1px;height:1px}',
      '.ft-opcao span{display:inline-flex;align-items:center;justify-content:center;min-width:3.25rem;min-height:48px;padding:.4rem 1rem;border:2px solid var(--borda-forte);border-radius:1rem;font-weight:800;font-size:1.15rem;cursor:pointer;background:var(--superficie)}',
      '.ft-opcao span:hover,.ft-cenario span:hover{border-color:var(--laranja)}',
      '.ft-opcao input:checked+span,.ft-cenario input:checked+span{border-color:var(--destaque);background:var(--superficie-2);box-shadow:inset 0 0 0 2px var(--destaque)}',
      '.ft-opcao input:checked+span::before{content:"✓";font-size:.8em;margin-right:.3em}',
      '.ft-opcao input:focus-visible+span,.ft-cenario input:focus-visible+span{outline:3px solid var(--foco);outline-offset:2px}',
      '.ft-cenarios{display:grid;gap:.6rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,15rem),1fr))}',
      '.ft-cenario{position:relative;display:block}',
      '.ft-cenario span{display:flex;flex-direction:column;gap:.2rem;height:100%;padding:.8rem 1rem;border:2px solid var(--borda-forte);border-radius:1rem;cursor:pointer;background:var(--superficie)}',
      '.ft-cenario input:checked+span strong::before{content:"✓ "}',
      '.ft-cenario small{font-weight:600;color:var(--suave);font-size:.925rem}',
      '.ft-acoes{margin:0 0 1rem}',
      '.ft-acoes-centro{justify-content:center}',
      '.ft-stats{display:grid;gap:.6rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,9.5rem),1fr));margin:0 0 1rem}',
      '.ft-stat{border:1px solid var(--borda);border-radius:1rem;padding:.65rem .9rem;background:var(--fundo);min-width:0}',
      '.ft-stat dt{color:var(--suave);font-size:.875rem;font-weight:700}',
      '.ft-stat dd{margin:0;font-weight:800;font-size:1.125rem;overflow-wrap:anywhere}',
      '.ft-bloco{border:2px solid var(--borda)!important;border-radius:1.25rem;padding:.5rem 1rem 0!important}',
      '.ft-bloco legend{font-family:var(--fonte-titulo);font-size:1.15rem;padding:0 .4rem}',
      '.ft-status{font-weight:700}',
      '.ft-sucesso .ft-status{color:var(--sucesso)}',
      '.ft-aviso-grande{margin:0 0 1.25rem}',
      '.ft-aviso-grande p:last-child{font-size:1.0625rem}',
      '.ft-regras{list-style:none;padding:0;margin:0 0 1rem;display:flex;flex-wrap:wrap;gap:.5rem}',
      '.ft-regras li{border:1px solid var(--borda);background:var(--superficie-2);border-radius:999px;padding:.3rem .8rem;font-size:.95rem}',
      '.ft-dado-linha{display:flex;flex-wrap:wrap;align-items:center;gap:1rem;margin-bottom:.5rem}',
      '.ft-dado-linha .acoes{margin:0}',
      '.ft-dado-face{display:grid;place-items:center;width:4.5rem;height:4.5rem;border-radius:1.1rem;background:var(--tinta);color:#fff;font:800 2rem/1 var(--fonte-titulo);border:3px solid var(--laranja);flex:none}',
      '.dark .ft-dado-face{background:#2b2549}',
      '.ft-dado-face.ft-descartada{border-style:dashed;border-color:var(--perigo);opacity:.8}',
      '.ft-rolou{animation:ft-rolar .35s ease}',
      '@keyframes ft-rolar{from{transform:rotate(-25deg) scale(.85)}to{transform:none}}',
      '.ft .barra{margin:0 0 1rem}',
      '.ft-slots{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:.3rem;max-width:26rem;margin:0 0 .75rem;font-family:var(--fonte-mono)}',
      '.ft-slot{aspect-ratio:1;display:grid;place-items:center;border:2px dashed var(--borda-forte);border-radius:.5rem;font-weight:800;font-size:clamp(.8rem,.7rem + .5vw,1.05rem);min-height:1.6rem}',
      '.ft-slot.cheio{border-style:solid;border-color:var(--destaque);background:var(--superficie-2)}',
      '.ft-placar{font-weight:800;color:var(--suave)}',
      '.ft-bolha{background:var(--fundo);border:2px solid var(--borda-forte);border-left-width:6px;border-radius:1.25rem 1.25rem 1.25rem .35rem;padding:1rem 1.25rem;margin:0 0 1rem;max-width:40rem}',
      '.ft-canal-whatsapp{border-left-color:#16a34a}.ft-canal-instagram{border-left-color:#c026d3}.ft-canal-email{border-left-color:#0369a1}.ft-canal-site{border-left-color:#4d4480}.ft-canal-telefone,.ft-canal-sms{border-left-color:#b45509}.ft-canal-app{border-left-color:#0f766e}.ft-canal-pessoalmente{border-left-color:#92420f}',
      '.ft .ft-canal{font-size:.875rem;font-weight:800;color:var(--suave);margin-bottom:.25rem;text-transform:uppercase;letter-spacing:.04em}',
      '.ft .ft-de{font-size:.95rem;margin-bottom:.5rem}',
      '.ft .ft-msg{white-space:pre-line;font-size:1.0625rem;margin:0}',
      '.ft-retorno{border:2px solid var(--borda);border-radius:1.25rem;padding:1rem 1.25rem;margin:0 0 1rem}',
      '.ft-retorno.certo{border-color:var(--sucesso);background:var(--sucesso-fundo)}',
      '.ft-retorno.errado{border-color:var(--perigo);background:var(--perigo-fundo)}',
      '.ft-retorno ul{margin:0 0 .5rem;padding-left:1.25rem}',
      '.ft-retorno .acoes{margin-top:.75rem}',
      '.ft .ft-retorno-titulo{font-family:var(--fonte-titulo);font-weight:800;font-size:1.2rem}',
      '.ft-final{text-align:center;padding:1rem 0}',
      '.ft .ft-final-emoji{font-size:3rem;line-height:1;margin-bottom:.5rem}',
      '.ft-endereco{font-family:var(--fonte-mono);font-size:clamp(1rem,.85rem + .9vw,1.4rem);background:var(--superficie-2);border:1px solid var(--borda);border-radius:1rem;padding:.6rem .7rem;margin:0 0 1rem;line-height:1.4}',
      '.ft-seg{font:inherit;color:inherit;background:transparent;border:0;border-bottom:5px solid var(--seg);border-radius:.4rem .4rem 0 0;padding:.25rem .08rem;margin:.15rem 0;cursor:pointer;word-break:break-all;text-align:left;vertical-align:top;max-width:100%}',
      '.ft-seg:hover{background:var(--superficie)}',
      '.ft-seg[aria-pressed=true]{background:var(--superficie);box-shadow:inset 0 0 0 2px var(--seg);font-weight:800}',
      '.ft-seg-hrp{--seg:#0369a1}.ft-seg-sep{--seg:#6b6585}.ft-seg-ver{--seg:#7c3aed}.ft-seg-dados{--seg:#b45509}.ft-seg-check{--seg:#047857}',
      '.dark .ft-seg-hrp{--seg:#38bdf8}.dark .ft-seg-sep{--seg:#b9b2d0}.dark .ft-seg-ver{--seg:#c4b5fd}.dark .ft-seg-dados{--seg:#ffc070}.dark .ft-seg-check{--seg:#34d399}',
      '.ft-seg-info code{border-bottom:4px solid var(--seg);padding:0 .15rem;word-break:break-all}',
      '.ft-prefixos{list-style:none;padding:0;margin:0 0 1rem;display:grid;gap:.5rem}',
      '.ft-prefixos li{border:1px solid var(--borda);border-radius:1rem;padding:.6rem .9rem;background:var(--fundo)}',
      '.ft-prefixos li.ft-destaque{border:2px solid var(--destaque)}',
      '.ft-prefixos code{font-weight:800}',
      '.ft-prefixos li>span:last-child{color:var(--suave);font-size:.95rem}',
      '.ft-grafico{display:block;width:100%;max-width:34rem;height:auto;margin:0 0 .25rem;overflow:visible}',
      '.ft-grafico text{fill:var(--suave);font-family:var(--fonte-texto);font-size:12px;font-weight:700}',
      '.ft-grafico .ft-g-forte{fill:var(--texto);font-weight:800}',
      '.ft-g-grade{stroke:var(--borda);stroke-width:1}',
      '.ft-g-eixo{stroke:var(--borda-forte);stroke-width:1.5}',
      '.ft-g-area{fill:var(--laranja);opacity:.16}',
      '.ft-g-linha{fill:none;stroke:var(--destaque);stroke-width:3;stroke-linejoin:round;stroke-linecap:round}',
      '.ft-g-futuro{stroke-dasharray:6 5;stroke-width:2.5}',
      '.ft-g-limite{stroke:var(--sucesso);stroke-width:1.5;stroke-dasharray:4 4}',
      '.ft-g-hoje{stroke:var(--texto);stroke-width:1.5;stroke-dasharray:2 3}',
      '.ft-g-ponto{fill:var(--destaque);stroke:var(--superficie);stroke-width:2}',
      '.ft .ft-legenda{font-size:.9rem;color:var(--suave);margin-bottom:1rem}',
      '.ft-preco-corpo{display:flex;flex-wrap:wrap;align-items:flex-start;gap:1rem}',
      '.ft-preco-moeda{flex:none;display:grid;place-items:center;width:3.5rem;height:3.5rem;border-radius:50%;background:var(--laranja);color:#1b1530;font:800 2rem/1 var(--fonte-titulo);border:3px solid var(--primaria-borda)}',
      '.ft-preco-texto{flex:1 1 14rem;min-width:0}',
      '.ft-preco-texto p{margin:0 0 .2rem}',
      '.ft .ft-preco-rotulo{font-weight:800;color:var(--suave);font-size:.95rem}',
      '.ft .ft-preco-valor{font-family:var(--fonte-titulo);font-weight:800;font-size:clamp(1.6rem,1.3rem + 1.5vw,2.3rem);line-height:1.1;margin:0 0 .2rem}',
      '.ft .ft-indisponivel,.ft .ft-carregando{font-size:1.35rem;color:var(--suave)}',
      '.ft-preco-botao{flex:none}',
      '.ft-recursos{list-style:none;padding:0;margin:0;display:grid;gap:1.25rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr))}',
      '.ft-recurso{display:flex;flex-direction:column}',
      '.ft-recurso h3{font-size:1.15rem;margin:0 0 .4rem}',
      '.ft-recurso p{margin:0 0 .6rem}',
      '.ft-recurso-tipo{font-size:.875rem;font-weight:800;color:var(--suave);text-transform:uppercase;letter-spacing:.04em}',
      '.ft-selos{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:auto!important}',
      '@media (prefers-reduced-motion:reduce){.ft *,.ft *::before{animation:none!important;transition:none!important}}'
    ].join('\n');
    var estilo = document.createElement('style');
    estilo.id = 'ft-estilo';
    estilo.textContent = css;
    document.head.appendChild(estilo);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montarTodas);
  else setTimeout(montarTodas, 0);
})();

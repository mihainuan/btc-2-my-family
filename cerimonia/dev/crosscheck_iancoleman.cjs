#!/usr/bin/env node
/**
 * Teste cruzado (SÓ PARA DESENVOLVIMENTO — não faz parte da cerimônia):
 * compara o verificar_carteira.py com a ferramenta real do Ian Coleman (bip39-standalone.html v0.5.6),
 * dirigindo a página num Chromium sem interface via Playwright.
 *
 * Para cada entropia de 32 caracteres hex (aleatórias + casos de borda), faz o mesmo que a pessoa
 * vai fazer na cerimônia: marca "Show entropy details", digita a entropia, clica em "Hex", mantém
 * "Use Raw Entropy (3 words per 32 bits)", abre a aba BIP84 com a moeda "BTC - Bitcoin" e lê o
 * painel de entropia, as palavras, o "Account Extended Public Key" e os 3 primeiros endereços.
 * Depois compara com a saída do programa Python. Também testa o caminho de restauração (digitar
 * as palavras no campo "BIP39 Mnemonic") e documenta dois comportamentos da ferramenta que o guia
 * precisa ensinar: ela RECUSA palavras em MAIÚSCULAS e abreviações de 4 letras (o Python aceita),
 * e clicar em "Hex" ANTES de digitar não desliga a autodetecção do tipo de entropia.
 *
 * Uso (o HTML de 4,5 MB NÃO fica no repositório; passe o caminho do arquivo verificado):
 *   IAN_HTML=/caminho/bip39-standalone.html NODE_PATH="$(npm root -g)" node cerimonia/dev/crosscheck_iancoleman.cjs
 * Variáveis opcionais: CASOS_ALEATORIOS (padrão 30), PYTHON (padrão python3).
 */
'use strict';

const { chromium } = require('playwright');
const { execFileSync } = require('node:child_process');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const IAN_HTML = process.env.IAN_HTML;
const PYTHON = process.env.PYTHON || 'python3';
const RANDOM_CASES = Number(process.env.CASOS_ALEATORIOS || 30);
const SCRIPT = path.join(__dirname, '..', 'verificar_carteira.py');
const ADDRESSES = 3;

if (!IAN_HTML || !fs.existsSync(IAN_HTML)) {
  console.error('Defina IAN_HTML com o caminho do bip39-standalone.html verificado.');
  process.exit(2);
}

/** Casos de borda escolhidos para pegar armadilhas conhecidas da ferramenta. */
const EDGE_CASES = [
  ['tudo zero', '0'.repeat(32)],
  ['tudo F', 'F'.repeat(32)],
  ['só dígitos 0-9 (autodetecção acharia "base 10")', '0123456789'.repeat(3) + '01'],
  ['só 0 e 1 (autodetecção acharia "binary")', '01'.repeat(16)],
  ['só 1-6 (autodetecção acharia "dice")', '123456'.repeat(5) + '12'],
  ['só 0-5 (autodetecção acharia "base 6")', '012345'.repeat(5) + '01'],
  ['vetor Trezor 7f7f...', '7F'.repeat(16)],
  ['vetor Trezor 8080...', '80'.repeat(16)],
  ['bit alto isolado', '8' + '0'.repeat(31)],
  ['bit baixo isolado', '0'.repeat(31) + '1'],
  ['metade F, metade 0', 'F'.repeat(16) + '0'.repeat(16)],
  ['DEADBEEF', 'DEADBEEF'.repeat(4)],
  ['minúsculas', 'abcdef0123456789'.repeat(2)],
];

function pythonWallet(hex) {
  const out = execFileSync(
    PYTHON,
    [SCRIPT, '--json', '--enderecos', String(ADDRESSES), 'hex', hex],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
  );
  return JSON.parse(out);
}

function pythonWalletFromWords(words) {
  const out = execFileSync(
    PYTHON,
    [SCRIPT, '--json', '--enderecos', String(ADDRESSES), 'palavras'],
    {
      encoding: 'utf8',
      input: words + '\n',
      stdio: ['pipe', 'pipe', 'ignore'],
    },
  );
  return JSON.parse(out);
}

async function waitStable(page, fn, arg, timeout = 30000) {
  // Espera até fn(arg) devolver um valor "pronto" e igual em duas leituras seguidas.
  const start = Date.now();
  let last = null;
  while (Date.now() - start < timeout) {
    const value = await page.evaluate(fn, arg);
    if (value && last && JSON.stringify(value) === JSON.stringify(last)) return value;
    last = value;
    await page.waitForTimeout(250);
  }
  throw new Error('tempo esgotado esperando a página calcular');
}

/** Lê palavras, zpub da conta BIP84 e endereços derivados da página. */
async function readOutputs(page) {
  await page.click('a[href="#bip84"]');
  return waitStable(
    page,
    (n) => {
      const phrase = document.querySelector('#phrase').value.trim();
      const xpub = document.querySelector('#bip84 .account-xpub').value.trim();
      const path = document.querySelector('#bip84-path').value.trim();
      const coin = document.querySelector('#network-phrase');
      const coinText = coin.options[coin.selectedIndex].text;
      const rows = [...document.querySelectorAll('tbody.addresses tr')].slice(0, n).map((tr) => ({
        path: tr.querySelector('.index span')?.textContent.trim() ?? '',
        address: tr.querySelector('.address span')?.textContent.trim() ?? '',
      }));
      const ready =
        phrase && xpub && rows.length === n && rows.every((r) => r.address.startsWith('bc1'));
      return ready ? { phrase, xpub, path, coinText, rows } : null;
    },
    ADDRESSES,
  );
}

async function readEntropyPanel(page) {
  return page.evaluate(() => {
    const q = (sel) => document.querySelector('.entropy-container ' + sel);
    return {
      type: q('.type').textContent.trim(),
      events: q('.event-count').textContent.trim(),
      bitsPerEvent: q('.bits-per-event').textContent.trim(),
      bits: q('.bits').textContent.trim(),
      wordCount: q('.word-count').textContent.trim(),
      filtered: q('.filtered').textContent.replace(/\s/g, ''),
      wordIndexes: q('.word-indexes').textContent.trim(),
      mnemonicLength: q('.mnemonic-length').value,
      mnemonicLengthText: q('.mnemonic-length').selectedOptions[0].text.trim(),
    };
  });
}

function compare(label, py, ian, failures) {
  const problems = [];
  if (ian.phrase !== py.words.join(' '))
    problems.push(`palavras: ian="${ian.phrase}" py="${py.words.join(' ')}"`);
  if (ian.xpub !== py.account_zpub) problems.push(`zpub: ian=${ian.xpub} py=${py.account_zpub}`);
  if (ian.coinText !== 'BTC - Bitcoin') problems.push(`moeda: ${ian.coinText}`);
  if (ian.path !== "m/84'/0'/0'/0") problems.push(`caminho: ${ian.path}`);
  py.receive.forEach((r, i) => {
    const row = ian.rows[i];
    if (!row || row.address !== r.address || row.path !== r.path) {
      problems.push(`endereço ${i}: ian=${JSON.stringify(row)} py=${JSON.stringify(r)}`);
    }
  });
  if (problems.length) failures.push(`${label}: ${problems.join('; ')}`);
  return problems.length === 0;
}

async function main() {
  const url = 'file://' + path.resolve(IAN_HTML);
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    deviceScaleFactor: 1,
  });
  // Bloqueia qualquer acesso à rede, como no notebook offline.
  await context.route(/^(?!file:)/, (route) => route.abort());
  const page = await context.newPage();

  const cases = EDGE_CASES.slice();
  for (let i = 0; i < RANDOM_CASES; i++) {
    cases.push([`aleatório ${i + 1}`, crypto.randomBytes(16).toString('hex').toUpperCase()]);
  }

  const failures = [];
  let entropyOk = 0;
  let restoreOk = 0;
  let restoreTotal = 0;
  const notes = new Set();

  for (const [label, hex] of cases) {
    const py = pythonWallet(hex);
    await page.goto(url);
    await page.check('.use-entropy'); // "Show entropy details"
    await page.fill('#entropy', hex);
    await waitStable(page, () => document.querySelector('#phrase').value.trim() || null);
    const before = await readEntropyPanel(page);
    if (before.type !== 'hexadecimal') {
      notes.add(
        `"${label}": antes do clique em Hex a autodetecção mostrava "${before.type}" (${before.bits} bits)`,
      );
    }
    // Clicar em "Hex" DEPOIS de digitar: se a autodetecção errou, o clique corrige; se acertou,
    // não muda nada. (Clicar antes de digitar não adianta: o Hex já vem marcado e o clique é ignorado.)
    await page.click('input[name="entropy-type"][value="hexadecimal"]');
    await page.waitForTimeout(400);
    const panel = await readEntropyPanel(page);
    let ian;
    try {
      ian = await readOutputs(page);
    } catch (err) {
      failures.push(`${label}: ${err.message}`);
      continue;
    }
    const problems = [];
    if (panel.type !== 'hexadecimal') problems.push(`Entropy Type=${panel.type}`);
    if (panel.events !== '32') problems.push(`Event Count=${panel.events}`);
    if (panel.bitsPerEvent !== '4.00') problems.push(`Avg Bits Per Event=${panel.bitsPerEvent}`);
    if (panel.bits !== '128') problems.push(`Total Bits=${panel.bits}`);
    if (panel.wordCount !== '12') problems.push(`Raw Entropy Words=${panel.wordCount}`);
    if (panel.filtered.toUpperCase() !== hex.toUpperCase())
      problems.push(`Filtered Entropy=${panel.filtered}`);
    if (panel.mnemonicLength !== 'raw')
      problems.push(`Mnemonic Length=${panel.mnemonicLengthText}`);
    if (panel.wordIndexes !== py.word_indexes.join(', '))
      problems.push(`Word Indexes=${panel.wordIndexes}`);
    if (problems.length) failures.push(`${label} (painel de entropia): ${problems.join('; ')}`);
    if (compare(label, py, ian, failures) && problems.length === 0) entropyOk++;
  }

  // Restauração: digitar as palavras (minúsculas) no campo "BIP39 Mnemonic" do Ian Coleman, e
  // as mesmas palavras no modo "palavras" do Python em 3 formas: minúsculas, MAIÚSCULAS e 4 letras.
  const restoreCases = cases.slice(0, 3).concat(cases.slice(-5));
  let pyVariantsOk = 0;
  let pyVariantsTotal = 0;
  for (const [label, hex] of restoreCases) {
    const py = pythonWallet(hex);
    restoreTotal++;
    await page.goto(url);
    await page.fill('#phrase', py.words.join(' '));
    let ian;
    try {
      ian = await readOutputs(page);
    } catch (err) {
      failures.push(`restauração ${label}: ${err.message}`);
      continue;
    }
    const entropyField = await page.evaluate(() => document.querySelector('#entropy').value.trim());
    const extra = [];
    if (entropyField.toUpperCase() !== hex.toUpperCase())
      extra.push(`campo Entropy=${entropyField}`);
    if (extra.length) failures.push(`restauração ${label}: ${extra.join('; ')}`);
    if (compare(`restauração ${label}`, py, ian, failures) && extra.length === 0) restoreOk++;
    const variants = {
      minúsculas: py.words.join(' '),
      MAIÚSCULAS: py.words.join(' ').toUpperCase(),
      '4 letras': py.words.map((w) => w.slice(0, 4).toUpperCase()).join(' '),
    };
    for (const [variant, typed] of Object.entries(variants)) {
      pyVariantsTotal++;
      const pyWords = pythonWalletFromWords(typed);
      if (
        pyWords.entropy_hex === hex.toUpperCase() &&
        pyWords.receive[0].address === py.receive[0].address
      ) {
        pyVariantsOk++;
      } else {
        failures.push(`python palavras (${variant}) ${label}: ${pyWords.entropy_hex}`);
      }
    }
  }

  // Comportamentos da ferramenta que o guia ensina (MAIÚSCULAS e 4 letras são recusadas).
  const [, sampleHex] = cases[cases.length - 1];
  const sample = pythonWallet(sampleHex);
  const refusals = {};
  for (const [variant, typed] of [
    ['MAIÚSCULAS', sample.words.join(' ').toUpperCase()],
    ['4 letras', sample.words.map((w) => w.slice(0, 4)).join(' ')],
  ]) {
    await page.goto(url);
    await page.fill('#phrase', typed);
    await page.waitForTimeout(2000);
    refusals[variant] = await page.evaluate(() => ({
      feedback: document.querySelector('.feedback').textContent.trim(),
      firstAddress:
        document.querySelector('tbody.addresses tr .address span')?.textContent.trim() ?? '',
    }));
    if (refusals[variant].firstAddress || !/not in wordlist/.test(refusals[variant].feedback)) {
      notes.add(`ATENÇÃO: o Ian Coleman aceitou ${variant}; revisar o guia`);
    }
  }

  await browser.close();

  console.log(`Entropia hex -> Ian Coleman x Python: ${entropyOk}/${cases.length} casos idênticos`);
  console.log(
    `  (cada caso: palavras, Word Indexes, painel de entropia, zpub da conta e ${ADDRESSES} endereços)`,
  );
  console.log(
    `Restauração pelas palavras no Ian Coleman: ${restoreOk}/${restoreTotal} casos idênticos`,
  );
  console.log(
    `Modo "palavras" do Python (minúsculas, MAIÚSCULAS, 4 letras): ${pyVariantsOk}/${pyVariantsTotal} corretos`,
  );
  for (const [variant, r] of Object.entries(refusals)) {
    console.log(
      `Ian Coleman com ${variant}: "${r.feedback.slice(0, 80)}" (endereço: ${r.firstAddress || 'nenhum'})`,
    );
  }
  for (const n of notes) console.log('Nota: ' + n);
  if (failures.length) {
    console.log(`\n${failures.length} DIVERGÊNCIA(S):`);
    for (const f of failures) console.log(' - ' + f);
    process.exit(1);
  }
  console.log('\nTUDO IGUAL.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

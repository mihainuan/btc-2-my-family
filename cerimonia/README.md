# cerimonia/ — criação offline das carteiras da família

Parte 1 do btc2myfamily: tudo o que é usado para criar, conferir e financiar as carteiras de papel
da família. **O guia completo, com o porquê de cada passo, está em
[`docs/CERIMONIA.md`](../docs/CERIMONIA.md).** Leia antes de usar qualquer coisa daqui.

## O que tem aqui

| Arquivo                                | Para quê                                                                                                                                                    |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `imprimir/index.html`                  | Índice dos materiais, o quadro "Quantas carteiras?" e dicas de impressão (A4, escala 100%, sem cabeçalho/rodapé).                                         |
| `imprimir/checklist.html`              | Checklist da cerimônia inteira em 1 página: preparação, cada carteira, depois, financiamento, entrega.                                                      |
| `imprimir/folha-de-rolagem.html`       | N páginas (uma por carteira): tabela d20 → hex, rolagens brutas, os 32 dígitos e o checklist da carteira. **Preenchida, ela é a carteira: destrua depois.** |
| `imprimir/cartao-cofre.html`           | N + 1 cartões-cofre (1 de reserva), 2 por folha, frente e verso: 12 palavras + endereço por dentro, capa e regras de ouro por fora.                      |
| `imprimir/folha-de-financiamento.html` | A4 deitada: os N endereços (A/C = adulto ou criança), valores, conferências e a transação em lote.                                                          |
| `verificar_carteira.py`                | Verificador **offline e independente** (Python 3.8+, só biblioteca padrão, um arquivo).                                                                     |
| `test_verificar_carteira.py`           | 67 testes automáticos do verificador.                                                                                                                       |
| `dev/crosscheck_iancoleman.cjs`        | Só para desenvolvimento: compara o verificador com o Ian Coleman real num navegador automatizado. Não faz parte da cerimônia.                               |

As folhas são HTML com um pequeno script embutido e nada externo: abra no navegador (dois cliques,
funciona offline), escolha o número de carteiras no quadro **"Quantas carteiras?"** do topo (1 a 20,
padrão 7; ou abra com `?n=11` no fim do endereço) e imprima. O quadro não sai na impressão. Sem
JavaScript, as folhas saem no padrão de 7.
Imprima **em branco, antes** da cerimônia. Nada preenchido passa por impressora, scanner ou câmera.

## Ordem de uso

1. **Hoje, no computador online:** leia o guia; baixe e verifique o Ian Coleman v0.5.6 (assinatura
   PGP + SHA-256, comandos no guia); rode `python3 cerimonia/verificar_carteira.py teste`; imprima
   os materiais de `imprimir/`.
2. **Notebook offline (Tails, modo offline):** copie `bip39-standalone.html` e
   `verificar_carteira.py` por pendrive, confira os hashes e rode `teste` de novo.
3. **Para cada carteira:** folha de rolagem → Ian Coleman → cartão-cofre → `verificar_carteira.py
hex` → teste de restauração (Ian Coleman **e** `verificar_carteira.py palavras`, lendo o cartão).
4. **Depois da última carteira** (mais de 8 carteiras: duas sessões, tudo trancado entre elas): desligar,
   destruir as folhas de rolagem só quando **todos** os testes de restauração passaram, lacrar os envelopes.
   Envelopes de crianças vão para os pais (veja "Carteiras para crianças e adolescentes" no guia).
5. **Financiamento:** folha de financiamento no computador online, uma transação em lote.

## O verificador em 30 segundos

```bash
python3 verificar_carteira.py teste       # vetores oficiais: tem que dar tudo OK
python3 verificar_carteira.py hex         # digita os 32 dígitos hex da folha
python3 verificar_carteira.py dados       # ou digita as rolagens do d20, uma a uma
python3 verificar_carteira.py palavras    # teste de restauração: as 12 palavras do cartão
python3 verificar_carteira.py recuperar   # emergência: uma palavra ilegível + o endereço do cartão
python3 verificar_carteira.py --ajuda
```

Mostra: a entropia em grupos de 4, as 12 palavras com a posição na lista (1–2048) e o índice do Ian
Coleman (0–2047, `Word Indexes`), a master fingerprint, a zpub da conta BIP84 `m/84'/0'/0'`
(`Account Extended Public Key`) e os primeiros endereços `bc1q...` (`--enderecos N`, padrão 3).
**Nunca** mostra chave privada, zprv ou WIF; não grava arquivos; não usa a rede (e avisa se
encontrar uma rede ativa).

## Para quem desenvolve

```bash
python3 -m unittest discover -s cerimonia -v      # ~30 s (um teste de recuperação leva ~20 s)

# Teste cruzado com a ferramenta real (precisa do Playwright/Chromium e do HTML verificado,
# que NÃO fica no repositório: são 4,5 MB de terceiros):
IAN_HTML=/caminho/bip39-standalone.html NODE_PATH="$(npm root -g)" \
  node cerimonia/dev/crosscheck_iancoleman.cjs
```

Resultado em 21/12/2026: 43/43 entropias e 8/8 restaurações idênticas ao Ian Coleman v0.5.6;
na revisão do mesmo dia, com 40 entropias aleatórias novas, 53/53 e 8/8
(detalhes na seção 12 do guia).

A tabela d20 → hex é a mesma de `packages/shared/src/dice.ts` (um teste confere). Se mudar uma,
mude todas: o verificador, as folhas impressas, o guia e o widget do site.

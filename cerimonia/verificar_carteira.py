#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
verificar_carteira.py — verificador OFFLINE e independente das carteiras da cerimônia btc2myfamily.

O QUE ESTE PROGRAMA FAZ
    Recebe a entropia de uma carteira (32 dígitos hexadecimais vindos das rolagens do d20) ou as
    12 palavras escritas no cartão-cofre e calcula, do zero e sem nenhuma biblioteca externa:
      * as 12 palavras BIP39 (lista oficial em inglês) e o índice de cada uma;
      * a chave pública estendida da conta BIP84 m/84'/0'/0' (zpub);
      * os primeiros endereços de recebimento bc1q... (m/84'/0'/0'/0/i).
    Se o resultado for IGUAL ao que o Ian Coleman (bip39-standalone.html) mostrou, você tem duas
    implementações independentes concordando. É a melhor forma de "confiar verificando".

POR QUE SÓ BIBLIOTECA PADRÃO
    Para que você (ou qualquer pessoa) consiga auditar tudo lendo um único arquivo. A matemática da
    curva secp256k1, o RIPEMD-160, o base58check e o bech32 estão implementados aqui mesmo, em Python
    puro, priorizando clareza e correção (não velocidade). SHA-256, SHA-512, HMAC e PBKDF2 vêm do
    módulo hashlib/hmac do próprio Python.

SEGURANÇA
    * Rode SOMENTE no computador desconectado da cerimônia.
    * O programa não usa a rede, não grava arquivos, não guarda histórico e NUNCA mostra chaves
      privadas (nem zprv, nem WIF). Ele mostra as 12 palavras: ninguém pode estar olhando.
    * As contas de curva elíptica aqui não são de "tempo constante". Isso só importaria num
      computador com software espião medindo o tempo — e nesse caso o espião já veria a tela.

USO
    python3 verificar_carteira.py teste       roda todos os testes embutidos (faça isto primeiro)
    python3 verificar_carteira.py dados       digita as rolagens do d20, uma a uma
    python3 verificar_carteira.py hex         digita os 32 caracteres hex da folha de rolagem
    python3 verificar_carteira.py palavras    digita as 12 palavras do cartão (teste de restauração)
    python3 verificar_carteira.py recuperar   emergência: recupera UMA palavra ilegível pelo endereço
    python3 verificar_carteira.py --ajuda     mostra a ajuda completa

Requisitos: Python 3.8 ou mais novo. Nenhuma dependência. Licença: MIT.
"""

from __future__ import annotations

import hashlib
import hmac
import json
import os
import sys
import time
import unicodedata
from typing import Callable, Dict, List, Optional, Sequence, Tuple

VERSAO = "1.0.0"

# =================================================================================================
# 1. LISTA OFICIAL DE PALAVRAS BIP39 (INGLÊS)
# =================================================================================================
# São 2048 palavras (2^11): cada palavra codifica 11 bits. A lista vem do repositório oficial
# bitcoin/bips (bip-0039/english.txt). Na inicialização conferimos o SHA-256 da lista contra o hash
# conhecido do arquivo oficial: se alguém alterar uma única letra, o programa se recusa a rodar.
# Propriedades importantes desta lista (também testadas abaixo):
#   * está em ordem alfabética;
#   * as 4 primeiras letras identificam cada palavra de forma única (por isso o cartão-cofre
#     aceita só as 4 primeiras letras, e este programa também).

WORDLIST_SHA256 = "2f5eed53a4727b4bf8880d8f3f199efc90e58503646d9ff8eff3a2ed3b24dbda"

_WORDLIST_TEXT = """
abandon ability able about above absent absorb abstract
absurd abuse access accident account accuse achieve acid
acoustic acquire across act action actor actress actual
adapt add addict address adjust admit adult advance
advice aerobic affair afford afraid again age agent
agree ahead aim air airport aisle alarm album
alcohol alert alien all alley allow almost alone
alpha already also alter always amateur amazing among
amount amused analyst anchor ancient anger angle angry
animal ankle announce annual another answer antenna antique
anxiety any apart apology appear apple approve april
arch arctic area arena argue arm armed armor
army around arrange arrest arrive arrow art artefact
artist artwork ask aspect assault asset assist assume
asthma athlete atom attack attend attitude attract auction
audit august aunt author auto autumn average avocado
avoid awake aware away awesome awful awkward axis
baby bachelor bacon badge bag balance balcony ball
bamboo banana banner bar barely bargain barrel base
basic basket battle beach bean beauty because become
beef before begin behave behind believe below belt
bench benefit best betray better between beyond bicycle
bid bike bind biology bird birth bitter black
blade blame blanket blast bleak bless blind blood
blossom blouse blue blur blush board boat body
boil bomb bone bonus book boost border boring
borrow boss bottom bounce box boy bracket brain
brand brass brave bread breeze brick bridge brief
bright bring brisk broccoli broken bronze broom brother
brown brush bubble buddy budget buffalo build bulb
bulk bullet bundle bunker burden burger burst bus
business busy butter buyer buzz cabbage cabin cable
cactus cage cake call calm camera camp can
canal cancel candy cannon canoe canvas canyon capable
capital captain car carbon card cargo carpet carry
cart case cash casino castle casual cat catalog
catch category cattle caught cause caution cave ceiling
celery cement census century cereal certain chair chalk
champion change chaos chapter charge chase chat cheap
check cheese chef cherry chest chicken chief child
chimney choice choose chronic chuckle chunk churn cigar
cinnamon circle citizen city civil claim clap clarify
claw clay clean clerk clever click client cliff
climb clinic clip clock clog close cloth cloud
clown club clump cluster clutch coach coast coconut
code coffee coil coin collect color column combine
come comfort comic common company concert conduct confirm
congress connect consider control convince cook cool copper
copy coral core corn correct cost cotton couch
country couple course cousin cover coyote crack cradle
craft cram crane crash crater crawl crazy cream
credit creek crew cricket crime crisp critic crop
cross crouch crowd crucial cruel cruise crumble crunch
crush cry crystal cube culture cup cupboard curious
current curtain curve cushion custom cute cycle dad
damage damp dance danger daring dash daughter dawn
day deal debate debris decade december decide decline
decorate decrease deer defense define defy degree delay
deliver demand demise denial dentist deny depart depend
deposit depth deputy derive describe desert design desk
despair destroy detail detect develop device devote diagram
dial diamond diary dice diesel diet differ digital
dignity dilemma dinner dinosaur direct dirt disagree discover
disease dish dismiss disorder display distance divert divide
divorce dizzy doctor document dog doll dolphin domain
donate donkey donor door dose double dove draft
dragon drama drastic draw dream dress drift drill
drink drip drive drop drum dry duck dumb
dune during dust dutch duty dwarf dynamic eager
eagle early earn earth easily east easy echo
ecology economy edge edit educate effort egg eight
either elbow elder electric elegant element elephant elevator
elite else embark embody embrace emerge emotion employ
empower empty enable enact end endless endorse enemy
energy enforce engage engine enhance enjoy enlist enough
enrich enroll ensure enter entire entry envelope episode
equal equip era erase erode erosion error erupt
escape essay essence estate eternal ethics evidence evil
evoke evolve exact example excess exchange excite exclude
excuse execute exercise exhaust exhibit exile exist exit
exotic expand expect expire explain expose express extend
extra eye eyebrow fabric face faculty fade faint
faith fall false fame family famous fan fancy
fantasy farm fashion fat fatal father fatigue fault
favorite feature february federal fee feed feel female
fence festival fetch fever few fiber fiction field
figure file film filter final find fine finger
finish fire firm first fiscal fish fit fitness
fix flag flame flash flat flavor flee flight
flip float flock floor flower fluid flush fly
foam focus fog foil fold follow food foot
force forest forget fork fortune forum forward fossil
foster found fox fragile frame frequent fresh friend
fringe frog front frost frown frozen fruit fuel
fun funny furnace fury future gadget gain galaxy
gallery game gap garage garbage garden garlic garment
gas gasp gate gather gauge gaze general genius
genre gentle genuine gesture ghost giant gift giggle
ginger giraffe girl give glad glance glare glass
glide glimpse globe gloom glory glove glow glue
goat goddess gold good goose gorilla gospel gossip
govern gown grab grace grain grant grape grass
gravity great green grid grief grit grocery group
grow grunt guard guess guide guilt guitar gun
gym habit hair half hammer hamster hand happy
harbor hard harsh harvest hat have hawk hazard
head health heart heavy hedgehog height hello helmet
help hen hero hidden high hill hint hip
hire history hobby hockey hold hole holiday hollow
home honey hood hope horn horror horse hospital
host hotel hour hover hub huge human humble
humor hundred hungry hunt hurdle hurry hurt husband
hybrid ice icon idea identify idle ignore ill
illegal illness image imitate immense immune impact impose
improve impulse inch include income increase index indicate
indoor industry infant inflict inform inhale inherit initial
inject injury inmate inner innocent input inquiry insane
insect inside inspire install intact interest into invest
invite involve iron island isolate issue item ivory
jacket jaguar jar jazz jealous jeans jelly jewel
job join joke journey joy judge juice jump
jungle junior junk just kangaroo keen keep ketchup
key kick kid kidney kind kingdom kiss kit
kitchen kite kitten kiwi knee knife knock know
lab label labor ladder lady lake lamp language
laptop large later latin laugh laundry lava law
lawn lawsuit layer lazy leader leaf learn leave
lecture left leg legal legend leisure lemon lend
length lens leopard lesson letter level liar liberty
library license life lift light like limb limit
link lion liquid list little live lizard load
loan lobster local lock logic lonely long loop
lottery loud lounge love loyal lucky luggage lumber
lunar lunch luxury lyrics machine mad magic magnet
maid mail main major make mammal man manage
mandate mango mansion manual maple marble march margin
marine market marriage mask mass master match material
math matrix matter maximum maze meadow mean measure
meat mechanic medal media melody melt member memory
mention menu mercy merge merit merry mesh message
metal method middle midnight milk million mimic mind
minimum minor minute miracle mirror misery miss mistake
mix mixed mixture mobile model modify mom moment
monitor monkey monster month moon moral more morning
mosquito mother motion motor mountain mouse move movie
much muffin mule multiply muscle museum mushroom music
must mutual myself mystery myth naive name napkin
narrow nasty nation nature near neck need negative
neglect neither nephew nerve nest net network neutral
never news next nice night noble noise nominee
noodle normal north nose notable note nothing notice
novel now nuclear number nurse nut oak obey
object oblige obscure observe obtain obvious occur ocean
october odor off offer office often oil okay
old olive olympic omit once one onion online
only open opera opinion oppose option orange orbit
orchard order ordinary organ orient original orphan ostrich
other outdoor outer output outside oval oven over
own owner oxygen oyster ozone pact paddle page
pair palace palm panda panel panic panther paper
parade parent park parrot party pass patch path
patient patrol pattern pause pave payment peace peanut
pear peasant pelican pen penalty pencil people pepper
perfect permit person pet phone photo phrase physical
piano picnic picture piece pig pigeon pill pilot
pink pioneer pipe pistol pitch pizza place planet
plastic plate play please pledge pluck plug plunge
poem poet point polar pole police pond pony
pool popular portion position possible post potato pottery
poverty powder power practice praise predict prefer prepare
present pretty prevent price pride primary print priority
prison private prize problem process produce profit program
project promote proof property prosper protect proud provide
public pudding pull pulp pulse pumpkin punch pupil
puppy purchase purity purpose purse push put puzzle
pyramid quality quantum quarter question quick quit quiz
quote rabbit raccoon race rack radar radio rail
rain raise rally ramp ranch random range rapid
rare rate rather raven raw razor ready real
reason rebel rebuild recall receive recipe record recycle
reduce reflect reform refuse region regret regular reject
relax release relief rely remain remember remind remove
render renew rent reopen repair repeat replace report
require rescue resemble resist resource response result retire
retreat return reunion reveal review reward rhythm rib
ribbon rice rich ride ridge rifle right rigid
ring riot ripple risk ritual rival river road
roast robot robust rocket romance roof rookie room
rose rotate rough round route royal rubber rude
rug rule run runway rural sad saddle sadness
safe sail salad salmon salon salt salute same
sample sand satisfy satoshi sauce sausage save say
scale scan scare scatter scene scheme school science
scissors scorpion scout scrap screen script scrub sea
search season seat second secret section security seed
seek segment select sell seminar senior sense sentence
series service session settle setup seven shadow shaft
shallow share shed shell sheriff shield shift shine
ship shiver shock shoe shoot shop short shoulder
shove shrimp shrug shuffle shy sibling sick side
siege sight sign silent silk silly silver similar
simple since sing siren sister situate six size
skate sketch ski skill skin skirt skull slab
slam sleep slender slice slide slight slim slogan
slot slow slush small smart smile smoke smooth
snack snake snap sniff snow soap soccer social
sock soda soft solar soldier solid solution solve
someone song soon sorry sort soul sound soup
source south space spare spatial spawn speak special
speed spell spend sphere spice spider spike spin
spirit split spoil sponsor spoon sport spot spray
spread spring spy square squeeze squirrel stable stadium
staff stage stairs stamp stand start state stay
steak steel stem step stereo stick still sting
stock stomach stone stool story stove strategy street
strike strong struggle student stuff stumble style subject
submit subway success such sudden suffer sugar suggest
suit summer sun sunny sunset super supply supreme
sure surface surge surprise surround survey suspect sustain
swallow swamp swap swarm swear sweet swift swim
swing switch sword symbol symptom syrup system table
tackle tag tail talent talk tank tape target
task taste tattoo taxi teach team tell ten
tenant tennis tent term test text thank that
theme then theory there they thing this thought
three thrive throw thumb thunder ticket tide tiger
tilt timber time tiny tip tired tissue title
toast tobacco today toddler toe together toilet token
tomato tomorrow tone tongue tonight tool tooth top
topic topple torch tornado tortoise toss total tourist
toward tower town toy track trade traffic tragic
train transfer trap trash travel tray treat tree
trend trial tribe trick trigger trim trip trophy
trouble truck true truly trumpet trust truth try
tube tuition tumble tuna tunnel turkey turn turtle
twelve twenty twice twin twist two type typical
ugly umbrella unable unaware uncle uncover under undo
unfair unfold unhappy uniform unique unit universe unknown
unlock until unusual unveil update upgrade uphold upon
upper upset urban urge usage use used useful
useless usual utility vacant vacuum vague valid valley
valve van vanish vapor various vast vault vehicle
velvet vendor venture venue verb verify version very
vessel veteran viable vibrant vicious victory video view
village vintage violin virtual virus visa visit visual
vital vivid vocal voice void volcano volume vote
voyage wage wagon wait walk wall walnut want
warfare warm warrior wash wasp waste water wave
way wealth weapon wear weasel weather web wedding
weekend weird welcome west wet whale what wheat
wheel when where whip whisper wide width wife
wild will win window wine wing wink winner
winter wire wisdom wise wish witness wolf woman
wonder wood wool word work world worry worth
wrap wreck wrestle wrist write wrong yard year
yellow you young youth zebra zero zone zoo
"""

WORDLIST: List[str] = _WORDLIST_TEXT.split()
WORD_INDEX: Dict[str, int] = {word: i for i, word in enumerate(WORDLIST)}


def wordlist_sha256() -> str:
    """SHA-256 da lista no mesmo formato do arquivo oficial: uma palavra por linha, com '\\n' final."""
    return hashlib.sha256(("\n".join(WORDLIST) + "\n").encode("ascii")).hexdigest()


def check_wordlist() -> None:
    """Autoverificação da lista de palavras. Levanta RuntimeError se algo estiver errado."""
    if len(WORDLIST) != 2048:
        raise RuntimeError("a lista BIP39 embutida não tem 2048 palavras")
    if wordlist_sha256() != WORDLIST_SHA256:
        raise RuntimeError("o SHA-256 da lista BIP39 embutida não confere com o arquivo oficial")


# =================================================================================================
# 2. DADO DE 20 FACES (d20) -> HEXADECIMAL
# =================================================================================================
# Amostragem por rejeição: das 20 faces, 16 viram um dígito hex (4 bits) e 4 são descartadas.
# Como as 16 faces aceitas são igualmente prováveis num dado honesto, cada rolagem aceita vale
# exatamente 4 bits, sem viés nenhum. 32 rolagens aceitas = 128 bits = 12 palavras.
# Esta tabela é idêntica à de packages/shared/src/dice.ts e à da folha de rolagem impressa.
#
#     1..9   -> "1".."9"     10 -> "0"     11..16 -> "A".."F"     17..20 -> role de novo

D20_TO_HEX: Dict[int, str] = {
    1: "1", 2: "2", 3: "3", 4: "4", 5: "5", 6: "6", 7: "7", 8: "8", 9: "9",
    10: "0", 11: "A", 12: "B", 13: "C", 14: "D", 15: "E", 16: "F",
}

HEX_DIGITS = 32  # 32 dígitos hex = 128 bits = 12 palavras


def d20_to_hex(roll: int) -> Optional[str]:
    """Converte uma rolagem do d20 no dígito hex. Devolve None para 17..20 (rolar de novo)."""
    if isinstance(roll, bool) or not isinstance(roll, int) or roll < 1 or roll > 20:
        raise ValueError("rolagem inválida para um d20: %r (use números de 1 a 20)" % (roll,))
    return D20_TO_HEX.get(roll)


# =================================================================================================
# 3. FUNÇÕES DE HASH
# =================================================================================================
# SHA-256 e SHA-512 vêm do hashlib (padrão do Python). O RIPEMD-160 é implementado aqui porque
# o OpenSSL 3 frequentemente desativa o ripemd160 do hashlib.


def sha256(data: bytes) -> bytes:
    return hashlib.sha256(data).digest()


def hmac_sha512(key: bytes, data: bytes) -> bytes:
    return hmac.new(key, data, hashlib.sha512).digest()


# --- RIPEMD-160 (especificação de Dobbertin, Bosselaers e Preneel, 1996) -------------------------
# Duas "linhas" paralelas (esquerda e direita) de 80 passos cada, sobre blocos de 64 bytes,
# com palavras de 32 bits em little-endian. As tabelas abaixo são as da especificação.

_RMD_ZL = [
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
    7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8,
    3, 10, 14, 4, 9, 15, 8, 1, 2, 7, 0, 6, 13, 11, 5, 12,
    1, 9, 11, 10, 0, 8, 12, 4, 13, 3, 7, 15, 14, 5, 6, 2,
    4, 0, 5, 9, 7, 12, 2, 10, 14, 1, 3, 8, 11, 6, 15, 13,
]
_RMD_ZR = [
    5, 14, 7, 0, 9, 2, 11, 4, 13, 6, 15, 8, 1, 10, 3, 12,
    6, 11, 3, 7, 0, 13, 5, 10, 14, 15, 8, 12, 4, 9, 1, 2,
    15, 5, 1, 3, 7, 14, 6, 9, 11, 8, 12, 2, 10, 0, 4, 13,
    8, 6, 4, 1, 3, 11, 15, 0, 5, 12, 2, 13, 9, 7, 10, 14,
    12, 15, 10, 4, 1, 5, 8, 7, 6, 2, 13, 14, 0, 3, 9, 11,
]
_RMD_SL = [
    11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8,
    7, 6, 8, 13, 11, 9, 7, 15, 7, 12, 15, 9, 11, 7, 13, 12,
    11, 13, 6, 7, 14, 9, 13, 15, 14, 8, 13, 6, 5, 12, 7, 5,
    11, 12, 14, 15, 14, 15, 9, 8, 9, 14, 5, 6, 8, 6, 5, 12,
    9, 15, 5, 11, 6, 8, 13, 12, 5, 12, 13, 14, 11, 8, 5, 6,
]
_RMD_SR = [
    8, 9, 9, 11, 13, 15, 15, 5, 7, 7, 8, 11, 14, 14, 12, 6,
    9, 13, 15, 7, 12, 8, 9, 11, 7, 7, 12, 7, 6, 15, 13, 11,
    9, 7, 15, 11, 8, 6, 6, 14, 12, 13, 5, 14, 13, 13, 7, 5,
    15, 5, 8, 11, 14, 14, 6, 14, 6, 9, 12, 9, 12, 5, 15, 8,
    8, 5, 12, 9, 12, 5, 14, 6, 8, 13, 6, 5, 15, 13, 11, 11,
]
_RMD_KL = [0x00000000, 0x5A827999, 0x6ED9EBA1, 0x8F1BBCDC, 0xA953FD4E]
_RMD_KR = [0x50A28BE6, 0x5C4DD124, 0x6D703EF3, 0x7A6D76E9, 0x00000000]
_MASK32 = 0xFFFFFFFF


def _rmd_f(j: int, x: int, y: int, z: int) -> int:
    """As cinco funções booleanas do RIPEMD-160 (j = 0..4)."""
    if j == 0:
        return x ^ y ^ z
    if j == 1:
        return (x & y) | (~x & z)
    if j == 2:
        return (x | ~y) ^ z
    if j == 3:
        return (x & z) | (y & ~z)
    return x ^ (y | ~z)


def _rol32(x: int, n: int) -> int:
    x &= _MASK32
    return ((x << n) | (x >> (32 - n))) & _MASK32


def ripemd160(data: bytes) -> bytes:
    """RIPEMD-160 em Python puro. Devolve 20 bytes."""
    h0, h1, h2, h3, h4 = 0x67452301, 0xEFCDAB89, 0x98BADCFE, 0x10325476, 0xC3D2E1F0
    # Preenchimento (igual ao MD4/MD5): bit 1, zeros, e o tamanho em bits (64 bits little-endian).
    msg = bytes(data) + b"\x80"
    msg += b"\x00" * ((56 - len(msg) % 64) % 64)
    msg += (8 * len(data) & 0xFFFFFFFFFFFFFFFF).to_bytes(8, "little")
    for off in range(0, len(msg), 64):
        x = [int.from_bytes(msg[off + 4 * i: off + 4 * i + 4], "little") for i in range(16)]
        al, bl, cl, dl, el = h0, h1, h2, h3, h4
        ar, br, cr, dr, er = h0, h1, h2, h3, h4
        for j in range(80):
            r = j // 16
            # Linha da esquerda: funções na ordem 0,1,2,3,4.
            t = _rol32(al + _rmd_f(r, bl, cl, dl) + x[_RMD_ZL[j]] + _RMD_KL[r], _RMD_SL[j]) + el
            al, el, dl, cl, bl = el, dl, _rol32(cl, 10), bl, t & _MASK32
            # Linha da direita: funções na ordem inversa 4,3,2,1,0.
            t = _rol32(ar + _rmd_f(4 - r, br, cr, dr) + x[_RMD_ZR[j]] + _RMD_KR[r], _RMD_SR[j]) + er
            ar, er, dr, cr, br = er, dr, _rol32(cr, 10), br, t & _MASK32
        t = (h1 + cl + dr) & _MASK32
        h1 = (h2 + dl + er) & _MASK32
        h2 = (h3 + el + ar) & _MASK32
        h3 = (h4 + al + br) & _MASK32
        h4 = (h0 + bl + cr) & _MASK32
        h0 = t
    return b"".join(h.to_bytes(4, "little") for h in (h0, h1, h2, h3, h4))


def hash160(data: bytes) -> bytes:
    """HASH160 = RIPEMD-160(SHA-256(dados)). É o "resumo" da chave pública usado no endereço."""
    return ripemd160(sha256(data))


# =================================================================================================
# 4. CURVA ELÍPTICA secp256k1
# =================================================================================================
# A curva do Bitcoin: y^2 = x^3 + 7 sobre o corpo finito dos inteiros módulo P.
# G é o ponto gerador e N é a quantidade de pontos do grupo gerado por G.
# Uma chave privada é um número k entre 1 e N-1; a chave pública é o ponto k·G
# ("somar G com ele mesmo k vezes", feito de forma eficiente por dobra-e-soma).
# Usamos coordenadas jacobianas (X, Y, Z) internamente para evitar uma divisão a cada passo;
# no fim convertemos para (x, y) "normais" (afins). O ponto no infinito é representado por None.

SECP_P = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F
SECP_N = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
SECP_GX = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
SECP_GY = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8
SECP_G = (SECP_GX, SECP_GY)

Point = Tuple[int, int]
JacobianPoint = Tuple[int, int, int]


def is_on_curve(pt: Point) -> bool:
    x, y = pt
    return 0 <= x < SECP_P and 0 <= y < SECP_P and (y * y - x * x * x - 7) % SECP_P == 0


def _jac_double(pt: Optional[JacobianPoint]) -> Optional[JacobianPoint]:
    if pt is None:
        return None
    x, y, z = pt
    if y == 0:
        return None
    p = SECP_P
    yy = y * y % p
    s = 4 * x * yy % p
    m = 3 * x * x % p  # o termo "a·Z^4" some porque a = 0 na secp256k1
    x3 = (m * m - 2 * s) % p
    y3 = (m * (s - x3) - 8 * yy * yy) % p
    z3 = 2 * y * z % p
    return (x3, y3, z3)


def _jac_add(p1: Optional[JacobianPoint], p2: Optional[JacobianPoint]) -> Optional[JacobianPoint]:
    if p1 is None:
        return p2
    if p2 is None:
        return p1
    p = SECP_P
    x1, y1, z1 = p1
    x2, y2, z2 = p2
    z1z1 = z1 * z1 % p
    z2z2 = z2 * z2 % p
    u1 = x1 * z2z2 % p
    u2 = x2 * z1z1 % p
    s1 = y1 * z2 * z2z2 % p
    s2 = y2 * z1 * z1z1 % p
    if u1 == u2:
        if s1 != s2:
            return None  # P + (-P) = infinito
        return _jac_double(p1)
    h = (u2 - u1) % p
    r = (s2 - s1) % p
    hh = h * h % p
    hhh = h * hh % p
    v = u1 * hh % p
    x3 = (r * r - hhh - 2 * v) % p
    y3 = (r * (v - x3) - s1 * hhh) % p
    z3 = h * z1 * z2 % p
    return (x3, y3, z3)


def _to_affine(pt: Optional[JacobianPoint]) -> Optional[Point]:
    if pt is None:
        return None
    x, y, z = pt
    z_inv = pow(z, SECP_P - 2, SECP_P)  # inverso modular pelo pequeno teorema de Fermat
    z_inv2 = z_inv * z_inv % SECP_P
    return (x * z_inv2 % SECP_P, y * z_inv2 * z_inv % SECP_P)


def point_add(a: Optional[Point], b: Optional[Point]) -> Optional[Point]:
    ja = None if a is None else (a[0], a[1], 1)
    jb = None if b is None else (b[0], b[1], 1)
    return _to_affine(_jac_add(ja, jb))


def point_mul(k: int, pt: Point = SECP_G) -> Optional[Point]:
    """k·pt por dobra-e-soma (lendo os bits de k do mais significativo para o menos)."""
    if k % SECP_N == 0:
        return None
    base = (pt[0], pt[1], 1)
    acc = None  # type: Optional[JacobianPoint]
    for bit in bin(k % SECP_N)[2:]:
        acc = _jac_double(acc)
        if bit == "1":
            acc = _jac_add(acc, base)
    result = _to_affine(acc)
    if result is not None and not is_on_curve(result):
        raise ArithmeticError("erro interno: o ponto calculado não está na curva")
    return result


def pubkey_from_privkey(k: int) -> bytes:
    """Chave pública comprimida (33 bytes): prefixo 02 (y par) ou 03 (y ímpar) + x em 32 bytes."""
    if not 0 < k < SECP_N:
        raise ValueError("chave privada fora do intervalo válido")
    pt = point_mul(k)
    assert pt is not None
    return serialize_point(pt)


def serialize_point(pt: Point) -> bytes:
    x, y = pt
    return bytes([2 + (y & 1)]) + x.to_bytes(32, "big")


def parse_point(data: bytes) -> Point:
    """Descomprime uma chave pública de 33 bytes, recalculando y a partir de x."""
    if len(data) != 33 or data[0] not in (2, 3):
        raise ValueError("chave pública comprimida inválida")
    x = int.from_bytes(data[1:], "big")
    if x >= SECP_P:
        raise ValueError("chave pública inválida (x fora do corpo)")
    y2 = (pow(x, 3, SECP_P) + 7) % SECP_P
    y = pow(y2, (SECP_P + 1) // 4, SECP_P)  # raiz quadrada (funciona porque P ≡ 3 mod 4)
    if y * y % SECP_P != y2:
        raise ValueError("chave pública inválida (x não está na curva)")
    if (y & 1) != (data[0] & 1):
        y = SECP_P - y
    return (x, y)


# =================================================================================================
# 5. BASE58CHECK (formato das chaves estendidas xpub/zpub)
# =================================================================================================

B58_ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"


def b58encode(data: bytes) -> str:
    n = int.from_bytes(data, "big")
    out = ""
    while n > 0:
        n, rem = divmod(n, 58)
        out = B58_ALPHABET[rem] + out
    pad = len(data) - len(data.lstrip(b"\x00"))  # cada byte zero inicial vira um "1"
    return "1" * pad + out


def b58decode(text: str) -> bytes:
    n = 0
    for ch in text:
        idx = B58_ALPHABET.find(ch)
        if idx < 0:
            raise ValueError("caractere inválido em base58: %r" % ch)
        n = n * 58 + idx
    body = n.to_bytes((n.bit_length() + 7) // 8, "big") if n else b""
    pad = len(text) - len(text.lstrip("1"))
    return b"\x00" * pad + body


def b58check_encode(payload: bytes) -> str:
    """Base58 com 4 bytes de verificação (os 4 primeiros bytes de SHA-256(SHA-256(dados)))."""
    return b58encode(payload + sha256(sha256(payload))[:4])


def b58check_decode(text: str) -> bytes:
    raw = b58decode(text)
    if len(raw) < 4 or sha256(sha256(raw[:-4]))[:4] != raw[-4:]:
        raise ValueError("checksum base58 inválido")
    return raw[:-4]


# =================================================================================================
# 6. BECH32 (BIP173) — formato dos endereços bc1q...
# =================================================================================================
# Um endereço bech32 tem: parte legível ("bc" na rede principal), o separador "1" e os dados em
# um alfabeto de 32 caracteres, terminando em 6 caracteres de checksum. O checksum detecta com
# garantia qualquer erro de até 4 caracteres: um endereço digitado errado é recusado pela carteira.
# Endereços SegWit versão 0 (bc1q...) usam bech32; versões 1+ (bc1p...) usam bech32m (BIP350),
# que não é necessário aqui e por isso é recusado.

BECH32_CHARSET = "qpzry9x8gf2tvdw0s3jn54khce6mua7l"
_BECH32_GEN = (0x3B6A57B2, 0x26508E6D, 0x1EA119FA, 0x3D4233DD, 0x2A1462B3)


def _bech32_polymod(values: Sequence[int]) -> int:
    chk = 1
    for v in values:
        top = chk >> 25
        chk = ((chk & 0x1FFFFFF) << 5) ^ v
        for i in range(5):
            if (top >> i) & 1:
                chk ^= _BECH32_GEN[i]
    return chk


def _bech32_hrp_expand(hrp: str) -> List[int]:
    return [ord(c) >> 5 for c in hrp] + [0] + [ord(c) & 31 for c in hrp]


def bech32_encode(hrp: str, data: Sequence[int]) -> str:
    values = _bech32_hrp_expand(hrp) + list(data)
    polymod = _bech32_polymod(values + [0] * 6) ^ 1
    checksum = [(polymod >> 5 * (5 - i)) & 31 for i in range(6)]
    return hrp + "1" + "".join(BECH32_CHARSET[d] for d in list(data) + checksum)


def bech32_decode(text: str) -> Tuple[str, List[int]]:
    """Decodifica e valida uma string bech32. Levanta ValueError com o motivo se for inválida."""
    if any(ord(c) < 33 or ord(c) > 126 for c in text):
        raise ValueError("caractere fora do intervalo permitido")
    if text.lower() != text and text.upper() != text:
        raise ValueError("mistura de maiúsculas e minúsculas")
    text = text.lower()
    pos = text.rfind("1")
    if pos < 1:
        raise ValueError("parte legível vazia ou separador '1' ausente")
    if pos + 7 > len(text):
        raise ValueError("checksum curto demais")
    if len(text) > 90:
        raise ValueError("comprimento total acima de 90 caracteres")
    hrp = text[:pos]
    data = []
    for c in text[pos + 1:]:
        idx = BECH32_CHARSET.find(c)
        if idx < 0:
            raise ValueError("caractere inválido nos dados: %r" % c)
        data.append(idx)
    if _bech32_polymod(_bech32_hrp_expand(hrp) + data) != 1:
        raise ValueError("checksum bech32 inválido")
    return hrp, data[:-6]


def convertbits(data: Sequence[int], frombits: int, tobits: int, pad: bool) -> List[int]:
    """Reagrupa uma sequência de números de `frombits` bits em números de `tobits` bits."""
    acc = 0
    bits = 0
    out = []
    maxv = (1 << tobits) - 1
    for value in data:
        if value < 0 or value >> frombits:
            raise ValueError("valor fora do intervalo na conversão de bits")
        acc = (acc << frombits) | value
        bits += frombits
        while bits >= tobits:
            bits -= tobits
            out.append((acc >> bits) & maxv)
    if pad:
        if bits:
            out.append((acc << (tobits - bits)) & maxv)
    elif bits >= frombits or ((acc << (tobits - bits)) & maxv):
        raise ValueError("preenchimento inválido na conversão de bits")
    return out


def segwit_v0_encode(hrp: str, program: bytes) -> str:
    if len(program) not in (20, 32):
        raise ValueError("programa SegWit v0 precisa ter 20 ou 32 bytes")
    return bech32_encode(hrp, [0] + convertbits(program, 8, 5, True))


def segwit_v0_decode(hrp: str, address: str) -> bytes:
    """Valida um endereço SegWit v0 (bc1q...) e devolve o programa (20 ou 32 bytes)."""
    got_hrp, data = bech32_decode(address)
    if got_hrp != hrp:
        raise ValueError("prefixo errado: esperado %r, veio %r" % (hrp, got_hrp))
    if not data:
        raise ValueError("seção de dados vazia")
    if data[0] != 0:
        raise ValueError("só endereços SegWit versão 0 (bc1q...) são aceitos aqui")
    program = bytes(convertbits(data[1:], 5, 8, False))
    if len(program) not in (20, 32):
        raise ValueError("tamanho de programa inválido para SegWit v0")
    return program


def p2wpkh_address(pubkey: bytes, hrp: str = "bc") -> str:
    """Endereço P2WPKH (BIP84): bech32 de versão 0 + HASH160 da chave pública comprimida."""
    return segwit_v0_encode(hrp, hash160(pubkey))


# =================================================================================================
# 7. BIP39 — entropia <-> 12 palavras <-> semente
# =================================================================================================
# 128 bits de entropia + 4 bits de checksum (os 4 primeiros bits do SHA-256 da entropia)
# = 132 bits = 12 grupos de 11 bits = 12 palavras. A última palavra carrega o checksum: por isso
# não dá para "inventar" 12 palavras quaisquer, e um erro de cópia quase sempre é detectado
# (1 chance em 16 de passar despercebido — daí o teste de restauração comparar o ENDEREÇO).


def entropy_to_mnemonic(entropy: bytes) -> List[str]:
    if len(entropy) not in (16, 20, 24, 28, 32):
        raise ValueError("a entropia precisa ter 128, 160, 192, 224 ou 256 bits")
    ent_bits = len(entropy) * 8
    cs_bits = ent_bits // 32
    checksum = sha256(entropy)[0] >> (8 - cs_bits)
    value = (int.from_bytes(entropy, "big") << cs_bits) | checksum
    total = ent_bits + cs_bits
    return [WORDLIST[(value >> (total - 11 * (i + 1))) & 0x7FF] for i in range(total // 11)]


def mnemonic_to_entropy(words: Sequence[str]) -> bytes:
    """Valida as palavras (existência e checksum) e devolve a entropia original."""
    if len(words) not in (12, 15, 18, 21, 24):
        raise ValueError("são necessárias 12, 15, 18, 21 ou 24 palavras (vieram %d)" % len(words))
    value = 0
    for pos, word in enumerate(words, 1):
        idx = WORD_INDEX.get(word)
        if idx is None:
            raise ValueError("a palavra %d (%r) não existe na lista BIP39" % (pos, word))
        value = (value << 11) | idx
    total = len(words) * 11
    cs_bits = total // 33
    ent_bits = total - cs_bits
    entropy = (value >> cs_bits).to_bytes(ent_bits // 8, "big")
    if sha256(entropy)[0] >> (8 - cs_bits) != value & ((1 << cs_bits) - 1):
        raise ValueError(
            "checksum inválido: alguma palavra foi copiada errado ou está fora de ordem"
        )
    return entropy


def mnemonic_to_seed(words: Sequence[str], passphrase: str = "") -> bytes:
    """Semente de 512 bits: PBKDF2-HMAC-SHA512, 2048 rodadas, sal = "mnemonic" + senha opcional.
    Na cerimônia a senha opcional (BIP39 passphrase) fica SEMPRE vazia."""
    phrase = unicodedata.normalize("NFKD", " ".join(words))
    salt = unicodedata.normalize("NFKD", "mnemonic" + passphrase)
    return hashlib.pbkdf2_hmac("sha512", phrase.encode("utf-8"), salt.encode("utf-8"), 2048)


def resolve_word(typed: str) -> str:
    """Converte o que a pessoa digitou numa palavra da lista.

    Aceita a palavra inteira ou um começo com pelo menos 4 letras (as 4 primeiras letras
    identificam cada palavra de forma única). Levanta ValueError com uma mensagem amigável."""
    t = typed.strip().lower()
    if not t:
        raise ValueError("palavra vazia")
    if not t.isascii() or not t.isalpha():
        raise ValueError("%r tem caracteres que não são letras sem acento" % typed)
    if t in WORD_INDEX:
        return t
    if len(t) < 4:
        raise ValueError(
            "%r não está na lista; digite a palavra inteira ou pelo menos as 4 primeiras letras" % t
        )
    matches = [w for w in WORDLIST if w.startswith(t)]
    if len(matches) == 1:
        return matches[0]
    hint = [w for w in WORDLIST if w[:4] == t[:4]]
    if hint:
        raise ValueError("%r não está na lista. Você quis dizer %s?" % (t, " ou ".join(hint)))
    raise ValueError("%r não está na lista BIP39 (confira a letra no cartão)" % t)


# =================================================================================================
# 8. BIP32 — chaves hierárquicas determinísticas
# =================================================================================================
# A semente gera uma chave-mestra (chave privada + "chain code"). A partir dela, cada filho é
# derivado com HMAC-SHA512. Índices >= 2^31 são "endurecidos" (hardened, marcados com ' ):
# só podem ser derivados com a chave PRIVADA do pai. O BIP84 usa o caminho
#     m / 84' / 0' / 0' / troco / índice
# onde 84' = propósito (SegWit nativo), 0' = Bitcoin, 0' = conta 0, troco = 0 (recebimento)
# ou 1 (troco) e índice = 0, 1, 2...

HARDENED = 0x80000000

VERSION_BYTES = {
    "xprv": 0x0488ADE4,
    "xpub": 0x0488B21E,
    "zprv": 0x04B2430C,  # BIP84 (SegWit nativo), privada
    "zpub": 0x04B24746,  # BIP84 (SegWit nativo), pública
}


class ExtendedKey:
    """Chave estendida BIP32. Se `privkey` for None, é só a parte pública (xpub/zpub)."""

    __slots__ = ("depth", "parent_fingerprint", "child_number", "chain_code", "privkey", "pubkey")

    def __init__(self, depth: int, parent_fingerprint: bytes, child_number: int,
                 chain_code: bytes, privkey: Optional[int], pubkey: bytes) -> None:
        self.depth = depth
        self.parent_fingerprint = parent_fingerprint
        self.child_number = child_number
        self.chain_code = chain_code
        self.privkey = privkey
        self.pubkey = pubkey

    def fingerprint(self) -> bytes:
        """Os 4 primeiros bytes do HASH160 da chave pública (identificam a chave)."""
        return hash160(self.pubkey)[:4]

    def neutered(self) -> "ExtendedKey":
        """A mesma chave sem a parte privada."""
        return ExtendedKey(self.depth, self.parent_fingerprint, self.child_number,
                           self.chain_code, None, self.pubkey)

    def serialize(self, kind: str) -> str:
        """Serializa no formato base58check de 78 bytes (BIP32)."""
        private = kind.endswith("prv")
        if private and self.privkey is None:
            raise ValueError("chave pública não pode ser serializada como privada")
        key_data = (b"\x00" + self.privkey.to_bytes(32, "big")) if private else self.pubkey
        payload = (
            VERSION_BYTES[kind].to_bytes(4, "big")
            + bytes([self.depth])
            + self.parent_fingerprint
            + self.child_number.to_bytes(4, "big")
            + self.chain_code
            + key_data
        )
        return b58check_encode(payload)


def master_key_from_seed(seed: bytes) -> ExtendedKey:
    digest = hmac_sha512(b"Bitcoin seed", seed)
    k = int.from_bytes(digest[:32], "big")
    if not 0 < k < SECP_N:
        raise ValueError("semente inválida (probabilidade desprezível; use outra entropia)")
    return ExtendedKey(0, b"\x00" * 4, 0, digest[32:], k, pubkey_from_privkey(k))


def derive_private_child(parent: ExtendedKey, index: int) -> ExtendedKey:
    """CKDpriv: filho privado a partir do pai privado."""
    if parent.privkey is None:
        raise ValueError("derivação privada exige chave privada")
    if index >= HARDENED:
        data = b"\x00" + parent.privkey.to_bytes(32, "big") + index.to_bytes(4, "big")
    else:
        data = parent.pubkey + index.to_bytes(4, "big")
    digest = hmac_sha512(parent.chain_code, data)
    il = int.from_bytes(digest[:32], "big")
    child = (il + parent.privkey) % SECP_N
    if il >= SECP_N or child == 0:
        raise ValueError("filho inválido (probabilidade desprezível)")
    return ExtendedKey(parent.depth + 1, parent.fingerprint(), index, digest[32:],
                       child, pubkey_from_privkey(child))


def derive_public_child(parent: ExtendedKey, index: int) -> ExtendedKey:
    """CKDpub: filho público a partir do pai PÚBLICO (só índices não endurecidos).
    É assim que uma carteira só-de-observação (watch-only) com a zpub gera endereços."""
    if index >= HARDENED:
        raise ValueError("não dá para derivar filho endurecido a partir de chave pública")
    digest = hmac_sha512(parent.chain_code, parent.pubkey + index.to_bytes(4, "big"))
    il = int.from_bytes(digest[:32], "big")
    if il >= SECP_N:
        raise ValueError("filho inválido (probabilidade desprezível)")
    child_point = point_add(point_mul(il), parse_point(parent.pubkey))
    if child_point is None:
        raise ValueError("filho inválido (probabilidade desprezível)")
    return ExtendedKey(parent.depth + 1, parent.fingerprint(), index, digest[32:],
                       None, serialize_point(child_point))


def parse_path(path: str) -> List[int]:
    """Converte "m/84'/0'/0'" em [84+2^31, 0+2^31, 0+2^31]."""
    parts = path.split("/")
    if parts[0] != "m":
        raise ValueError("caminho precisa começar com m")
    out = []
    for p in parts[1:]:
        hardened = p.endswith("'") or p.lower().endswith("h")
        num = int(p.rstrip("'hH"))
        if not 0 <= num < HARDENED:
            raise ValueError("índice fora do intervalo no caminho")
        out.append(num + HARDENED if hardened else num)
    return out


def derive_path(master: ExtendedKey, path: str) -> ExtendedKey:
    key = master
    for index in parse_path(path):
        key = derive_private_child(key, index)
    return key


def wif_from_privkey(k: int) -> str:
    """WIF comprimido de rede principal. Usado SÓ nos testes internos para conferir os vetores
    oficiais do BIP84 — este programa nunca mostra chave privada na tela."""
    return b58check_encode(b"\x80" + k.to_bytes(32, "big") + b"\x01")


# =================================================================================================
# 9. A CARTEIRA DA CERIMÔNIA (BIP84, conta 0)
# =================================================================================================

ACCOUNT_PATH = "m/84'/0'/0'"


class WalletInfo:
    """Tudo o que é PÚBLICO ou necessário para conferir a carteira — nada de chave privada."""

    def __init__(self, entropy: bytes, words: List[str], master_fingerprint: str,
                 account_zpub: str, receive: List[Tuple[str, str]], change: List[Tuple[str, str]]):
        self.entropy = entropy
        self.words = words
        self.master_fingerprint = master_fingerprint
        self.account_zpub = account_zpub
        self.receive = receive
        self.change = change

    @property
    def entropy_hex(self) -> str:
        return self.entropy.hex().upper()

    @property
    def word_indexes(self) -> List[int]:
        """Índices de 0 a 2047, como no campo "Word Indexes" do Ian Coleman."""
        return [WORD_INDEX[w] for w in self.words]

    def to_dict(self) -> dict:
        return {
            "entropy_hex": self.entropy_hex,
            "words": self.words,
            "word_indexes": self.word_indexes,
            "master_fingerprint": self.master_fingerprint,
            "account_path": ACCOUNT_PATH,
            "account_zpub": self.account_zpub,
            "receive": [{"path": p, "address": a} for p, a in self.receive],
            "change": [{"path": p, "address": a} for p, a in self.change],
        }


def build_wallet(entropy: bytes, n_receive: int = 3, n_change: int = 0,
                 passphrase: str = "") -> WalletInfo:
    """Calcula palavras, zpub e endereços. Cada endereço é calculado por DOIS caminhos
    (derivação privada a partir da semente e derivação pública a partir da zpub) e os dois
    precisam bater — uma checagem extra de consistência interna."""
    words = entropy_to_mnemonic(entropy)
    if mnemonic_to_entropy(words) != entropy:
        raise ArithmeticError("erro interno: ida e volta entropia <-> palavras não bateu")
    seed = mnemonic_to_seed(words, passphrase)
    master = master_key_from_seed(seed)
    account = derive_path(master, ACCOUNT_PATH)
    account_pub = account.neutered()

    def addresses(branch: int, count: int) -> List[Tuple[str, str]]:
        out = []
        if count <= 0:
            return out
        branch_priv = derive_private_child(account, branch)
        branch_pub = derive_public_child(account_pub, branch)
        if branch_priv.pubkey != branch_pub.pubkey:
            raise ArithmeticError("erro interno: derivação privada e pública divergiram")
        for i in range(count):
            via_priv = p2wpkh_address(derive_private_child(branch_priv, i).pubkey)
            via_pub = p2wpkh_address(derive_public_child(branch_pub, i).pubkey)
            if via_priv != via_pub:
                raise ArithmeticError("erro interno: derivação privada e pública divergiram")
            segwit_v0_decode("bc", via_priv)  # o endereço gerado precisa passar na validação
            out.append(("%s/%d/%d" % (ACCOUNT_PATH, branch, i), via_priv))
        return out

    return WalletInfo(
        entropy=entropy,
        words=words,
        master_fingerprint=master.fingerprint().hex(),
        account_zpub=account_pub.serialize("zpub"),
        receive=addresses(0, n_receive),
        change=addresses(1, n_change),
    )


def parse_hex_entropy(text: str) -> bytes:
    """Aceita exatamente 32 caracteres hex (espaços e hífens entre os grupos são ignorados)."""
    cleaned = "".join(text.split()).replace("-", "")
    bad = sorted({c for c in cleaned if c not in "0123456789abcdefABCDEF"})
    if bad:
        raise ValueError(
            "caracteres que não são hexadecimais: %s (use só 0-9 e A-F)" % " ".join(repr(c) for c in bad)
        )
    if len(cleaned) != HEX_DIGITS:
        extra = ""
        if len(cleaned) > HEX_DIGITS:
            extra = (" Atenção: no modo \"Use Raw Entropy\", o Ian Coleman descartaria em silêncio"
                     " os PRIMEIROS caracteres excedentes.")
        raise ValueError("são necessários exatamente %d caracteres hex; vieram %d.%s"
                         % (HEX_DIGITS, len(cleaned), extra))
    return bytes.fromhex(cleaned)


def group(text: str, size: int = 4, sep: str = " ") -> str:
    return sep.join(text[i:i + size] for i in range(0, len(text), size))


def first_receive_address(entropy: bytes, passphrase: str = "") -> str:
    """Só o primeiro endereço de recebimento m/84'/0'/0'/0/0 (usado na recuperação)."""
    seed = mnemonic_to_seed(entropy_to_mnemonic(entropy), passphrase)
    key = derive_path(master_key_from_seed(seed), ACCOUNT_PATH + "/0/0")
    return p2wpkh_address(key.pubkey)


def recover_one_word(words: Sequence[Optional[str]], address: str,
                     progress: Optional[Callable[[int, int], None]] = None) -> List[List[str]]:
    """Recupera UMA palavra ilegível ou copiada errado, usando o endereço conhecido.

    `words` tem 12 posições; None marca a palavra ilegível. Se não houver None, testa trocar
    cada uma das 12 posições (útil quando o checksum falha ou o endereço não bate e você não
    sabe qual palavra está errada). Para cada candidata com checksum válido (~1 em 16), calcula
    o endereço m/84'/0'/0'/0/0 e compara com `address`. Devolve as frases que batem."""
    if len(words) != 12:
        raise ValueError("são necessárias 12 posições")
    segwit_v0_decode("bc", address)  # o endereço precisa ser um bc1q... válido
    address = address.lower()
    unknown = [i for i, w in enumerate(words) if w is None]
    if len(unknown) > 1:
        raise ValueError("só dá para recuperar UMA palavra por vez")
    positions = unknown if unknown else list(range(12))
    found = []
    total = len(positions) * len(WORDLIST)
    done = 0
    for pos in positions:
        for candidate in WORDLIST:
            done += 1
            if progress is not None and done % 512 == 0:
                progress(done, total)
            trial = [candidate if i == pos else w for i, w in enumerate(words)]
            if not unknown and candidate == words[pos]:
                continue
            try:
                entropy = mnemonic_to_entropy(trial)  # descarta ~15 de cada 16 pelo checksum
            except ValueError:
                continue
            if first_receive_address(entropy) == address:
                found.append(list(trial))
    if not unknown:
        try:
            if first_receive_address(mnemonic_to_entropy(list(words))) == address:
                found.insert(0, list(words))  # a frase original já estava certa
        except ValueError:
            pass
    return found


# =================================================================================================
# 10. VETORES DE TESTE OFICIAIS
# =================================================================================================
# Se qualquer um destes falhar, NÃO use o programa: alguma coisa foi alterada ou está quebrada.

# BIP39 — vetores do repositório trezor/python-mnemonic (vectors.json, lista "english").
# Formato: (entropia hex, palavras, semente hex, xprv da raiz). Todos usam a senha "TREZOR".
TREZOR_VECTORS = [
    ("00000000000000000000000000000000",
     "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about",
     "c55257c360c07c72029aebc1b53c05ed0362ada38ead3e3e9efa3708e53495531f09a6987599d18264c1e1c92f2cf141630c7a3c4ab7c81b2f001698e7463b04",
     "xprv9s21ZrQH143K3h3fDYiay8mocZ3afhfULfb5GX8kCBdno77K4HiA15Tg23wpbeF1pLfs1c5SPmYHrEpTuuRhxMwvKDwqdKiGJS9XFKzUsAF"),
    ("7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f",
     "legal winner thank year wave sausage worth useful legal winner thank yellow",
     "2e8905819b8723fe2c1d161860e5ee1830318dbf49a83bd451cfb8440c28bd6fa457fe1296106559a3c80937a1c1069be3a3a5bd381ee6260e8d9739fce1f607",
     "xprv9s21ZrQH143K2gA81bYFHqU68xz1cX2APaSq5tt6MFSLeXnCKV1RVUJt9FWNTbrrryem4ZckN8k4Ls1H6nwdvDTvnV7zEXs2HgPezuVccsq"),
    ("80808080808080808080808080808080",
     "letter advice cage absurd amount doctor acoustic avoid letter advice cage above",
     "d71de856f81a8acc65e6fc851a38d4d7ec216fd0796d0a6827a3ad6ed5511a30fa280f12eb2e47ed2ac03b5c462a0358d18d69fe4f985ec81778c1b370b652a8",
     "xprv9s21ZrQH143K2shfP28KM3nr5Ap1SXjz8gc2rAqqMEynmjt6o1qboCDpxckqXavCwdnYds6yBHZGKHv7ef2eTXy461PXUjBFQg6PrwY4Gzq"),
    ("ffffffffffffffffffffffffffffffff",
     "zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo wrong",
     "ac27495480225222079d7be181583751e86f571027b0497b5b5d11218e0a8a13332572917f0f8e5a589620c6f15b11c61dee327651a14c34e18231052e48c069",
     "xprv9s21ZrQH143K2V4oox4M8Zmhi2Fjx5XK4Lf7GKRvPSgydU3mjZuKGCTg7UPiBUD7ydVPvSLtg9hjp7MQTYsW67rZHAXeccqYqrsx8LcXnyd"),
    ("000000000000000000000000000000000000000000000000",
     "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon agent",
     "035895f2f481b1b0f01fcf8c289c794660b289981a78f8106447707fdd9666ca06da5a9a565181599b79f53b844d8a71dd9f439c52a3d7b3e8a79c906ac845fa",
     "xprv9s21ZrQH143K3mEDrypcZ2usWqFgzKB6jBBx9B6GfC7fu26X6hPRzVjzkqkPvDqp6g5eypdk6cyhGnBngbjeHTe4LsuLG1cCmKJka5SMkmU"),
    ("7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f",
     "legal winner thank year wave sausage worth useful legal winner thank year wave sausage worth useful legal will",
     "f2b94508732bcbacbcc020faefecfc89feafa6649a5491b8c952cede496c214a0c7b3c392d168748f2d4a612bada0753b52a1c7ac53c1e93abd5c6320b9e95dd",
     "xprv9s21ZrQH143K3Lv9MZLj16np5GzLe7tDKQfVusBni7toqJGcnKRtHSxUwbKUyUWiwpK55g1DUSsw76TF1T93VT4gz4wt5RM23pkaQLnvBh7"),
    ("808080808080808080808080808080808080808080808080",
     "letter advice cage absurd amount doctor acoustic avoid letter advice cage absurd amount doctor acoustic avoid letter always",
     "107d7c02a5aa6f38c58083ff74f04c607c2d2c0ecc55501dadd72d025b751bc27fe913ffb796f841c49b1d33b610cf0e91d3aa239027f5e99fe4ce9e5088cd65",
     "xprv9s21ZrQH143K3VPCbxbUtpkh9pRG371UCLDz3BjceqP1jz7XZsQ5EnNkYAEkfeZp62cDNj13ZTEVG1TEro9sZ9grfRmcYWLBhCocViKEJae"),
    ("ffffffffffffffffffffffffffffffffffffffffffffffff",
     "zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo when",
     "0cd6e5d827bb62eb8fc1e262254223817fd068a74b5b449cc2f667c3f1f985a76379b43348d952e2265b4cd129090758b3e3c2c49103b5051aac2eaeb890a528",
     "xprv9s21ZrQH143K36Ao5jHRVhFGDbLP6FCx8BEEmpru77ef3bmA928BxsqvVM27WnvvyfWywiFN8K6yToqMaGYfzS6Db1EHAXT5TuyCLBXUfdm"),
    ("0000000000000000000000000000000000000000000000000000000000000000",
     "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon art",
     "bda85446c68413707090a52022edd26a1c9462295029f2e60cd7c4f2bbd3097170af7a4d73245cafa9c3cca8d561a7c3de6f5d4a10be8ed2a5e608d68f92fcc8",
     "xprv9s21ZrQH143K32qBagUJAMU2LsHg3ka7jqMcV98Y7gVeVyNStwYS3U7yVVoDZ4btbRNf4h6ibWpY22iRmXq35qgLs79f312g2kj5539ebPM"),
    ("7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f",
     "legal winner thank year wave sausage worth useful legal winner thank year wave sausage worth useful legal winner thank year wave sausage worth title",
     "bc09fca1804f7e69da93c2f2028eb238c227f2e9dda30cd63699232578480a4021b146ad717fbb7e451ce9eb835f43620bf5c514db0f8add49f5d121449d3e87",
     "xprv9s21ZrQH143K3Y1sd2XVu9wtqxJRvybCfAetjUrMMco6r3v9qZTBeXiBZkS8JxWbcGJZyio8TrZtm6pkbzG8SYt1sxwNLh3Wx7to5pgiVFU"),
    ("8080808080808080808080808080808080808080808080808080808080808080",
     "letter advice cage absurd amount doctor acoustic avoid letter advice cage absurd amount doctor acoustic avoid letter advice cage absurd amount doctor acoustic bless",
     "c0c519bd0e91a2ed54357d9d1ebef6f5af218a153624cf4f2da911a0ed8f7a09e2ef61af0aca007096df430022f7a2b6fb91661a9589097069720d015e4e982f",
     "xprv9s21ZrQH143K3CSnQNYC3MqAAqHwxeTLhDbhF43A4ss4ciWNmCY9zQGvAKUSqVUf2vPHBTSE1rB2pg4avopqSiLVzXEU8KziNnVPauTqLRo"),
    ("ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
     "zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo zoo vote",
     "dd48c104698c30cfe2b6142103248622fb7bb0ff692eebb00089b32d22484e1613912f0a5b694407be899ffd31ed3992c456cdf60f5d4564b8ba3f05a69890ad",
     "xprv9s21ZrQH143K2WFF16X85T2QCpndrGwx6GueB72Zf3AHwHJaknRXNF37ZmDrtHrrLSHvbuRejXcnYxoZKvRquTPyp2JiNG3XcjQyzSEgqCB"),
    ("9e885d952ad362caeb4efe34a8e91bd2",
     "ozone drill grab fiber curtain grace pudding thank cruise elder eight picnic",
     "274ddc525802f7c828d8ef7ddbcdc5304e87ac3535913611fbbfa986d0c9e5476c91689f9c8a54fd55bd38606aa6a8595ad213d4c9c9f9aca3fb217069a41028",
     "xprv9s21ZrQH143K2oZ9stBYpoaZ2ktHj7jLz7iMqpgg1En8kKFTXJHsjxry1JbKH19YrDTicVwKPehFKTbmaxgVEc5TpHdS1aYhB2s9aFJBeJH"),
    ("6610b25967cdcca9d59875f5cb50b0ea75433311869e930b",
     "gravity machine north sort system female filter attitude volume fold club stay feature office ecology stable narrow fog",
     "628c3827a8823298ee685db84f55caa34b5cc195a778e52d45f59bcf75aba68e4d7590e101dc414bc1bbd5737666fbbef35d1f1903953b66624f910feef245ac",
     "xprv9s21ZrQH143K3uT8eQowUjsxrmsA9YUuQQK1RLqFufzybxD6DH6gPY7NjJ5G3EPHjsWDrs9iivSbmvjc9DQJbJGatfa9pv4MZ3wjr8qWPAK"),
    ("68a79eaca2324873eacc50cb9c6eca8cc68ea5d936f98787c60c7ebc74e6ce7c",
     "hamster diagram private dutch cause delay private meat slide toddler razor book happy fancy gospel tennis maple dilemma loan word shrug inflict delay length",
     "64c87cde7e12ecf6704ab95bb1408bef047c22db4cc7491c4271d170a1b213d20b385bc1588d9c7b38f1b39d415665b8a9030c9ec653d75e65f847d8fc1fc440",
     "xprv9s21ZrQH143K2XTAhys3pMNcGn261Fi5Ta2Pw8PwaVPhg3D8DWkzWQwjTJfskj8ofb81i9NP2cUNKxwjueJHHMQAnxtivTA75uUFqPFeWzk"),
    ("c0ba5a8e914111210f2bd131f3d5e08d",
     "scheme spot photo card baby mountain device kick cradle pact join borrow",
     "ea725895aaae8d4c1cf682c1bfd2d358d52ed9f0f0591131b559e2724bb234fca05aa9c02c57407e04ee9dc3b454aa63fbff483a8b11de949624b9f1831a9612",
     "xprv9s21ZrQH143K3FperxDp8vFsFycKCRcJGAFmcV7umQmcnMZaLtZRt13QJDsoS5F6oYT6BB4sS6zmTmyQAEkJKxJ7yByDNtRe5asP2jFGhT6"),
    ("6d9be1ee6ebd27a258115aad99b7317b9c8d28b6d76431c3",
     "horn tenant knee talent sponsor spell gate clip pulse soap slush warm silver nephew swap uncle crack brave",
     "fd579828af3da1d32544ce4db5c73d53fc8acc4ddb1e3b251a31179cdb71e853c56d2fcb11aed39898ce6c34b10b5382772db8796e52837b54468aeb312cfc3d",
     "xprv9s21ZrQH143K3R1SfVZZLtVbXEB9ryVxmVtVMsMwmEyEvgXN6Q84LKkLRmf4ST6QrLeBm3jQsb9gx1uo23TS7vo3vAkZGZz71uuLCcywUkt"),
    ("9f6a2878b2520799a44ef18bc7df394e7061a224d2c33cd015b157d746869863",
     "panda eyebrow bullet gorilla call smoke muffin taste mesh discover soft ostrich alcohol speed nation flash devote level hobby quick inner drive ghost inside",
     "72be8e052fc4919d2adf28d5306b5474b0069df35b02303de8c1729c9538dbb6fc2d731d5f832193cd9fb6aeecbc469594a70e3dd50811b5067f3b88b28c3e8d",
     "xprv9s21ZrQH143K2WNnKmssvZYM96VAr47iHUQUTUyUXH3sAGNjhJANddnhw3i3y3pBbRAVk5M5qUGFr4rHbEWwXgX4qrvrceifCYQJbbFDems"),
    ("23db8160a31d3e0dca3688ed941adbf3",
     "cat swing flag economy stadium alone churn speed unique patch report train",
     "deb5f45449e615feff5640f2e49f933ff51895de3b4381832b3139941c57b59205a42480c52175b6efcffaa58a2503887c1e8b363a707256bdd2b587b46541f5",
     "xprv9s21ZrQH143K4G28omGMogEoYgDQuigBo8AFHAGDaJdqQ99QKMQ5J6fYTMfANTJy6xBmhvsNZ1CJzRZ64PWbnTFUn6CDV2FxoMDLXdk95DQ"),
    ("8197a4a47f0425faeaa69deebc05ca29c0a5b5cc76ceacc0",
     "light rule cinnamon wrap drastic word pride squirrel upgrade then income fatal apart sustain crack supply proud access",
     "4cbdff1ca2db800fd61cae72a57475fdc6bab03e441fd63f96dabd1f183ef5b782925f00105f318309a7e9c3ea6967c7801e46c8a58082674c860a37b93eda02",
     "xprv9s21ZrQH143K3wtsvY8L2aZyxkiWULZH4vyQE5XkHTXkmx8gHo6RUEfH3Jyr6NwkJhvano7Xb2o6UqFKWHVo5scE31SGDCAUsgVhiUuUDyh"),
    ("066dca1a2bb7e8a1db2832148ce9933eea0f3ac9548d793112d9a95c9407efad",
     "all hour make first leader extend hole alien behind guard gospel lava path output census museum junior mass reopen famous sing advance salt reform",
     "26e975ec644423f4a4c4f4215ef09b4bd7ef924e85d1d17c4cf3f136c2863cf6df0a475045652c57eb5fb41513ca2a2d67722b77e954b4b3fc11f7590449191d",
     "xprv9s21ZrQH143K3rEfqSM4QZRVmiMuSWY9wugscmaCjYja3SbUD3KPEB1a7QXJoajyR2T1SiXU7rFVRXMV9XdYVSZe7JoUXdP4SRHTxsT1nzm"),
    ("f30f8c1da665478f49b001d94c5fc452",
     "vessel ladder alter error federal sibling chat ability sun glass valve picture",
     "2aaa9242daafcee6aa9d7269f17d4efe271e1b9a529178d7dc139cd18747090bf9d60295d0ce74309a78852a9caadf0af48aae1c6253839624076224374bc63f",
     "xprv9s21ZrQH143K2QWV9Wn8Vvs6jbqfF1YbTCdURQW9dLFKDovpKaKrqS3SEWsXCu6ZNky9PSAENg6c9AQYHcg4PjopRGGKmdD313ZHszymnps"),
    ("c10ec20dc3cd9f652c7fac2f1230f7a3c828389a14392f05",
     "scissors invite lock maple supreme raw rapid void congress muscle digital elegant little brisk hair mango congress clump",
     "7b4a10be9d98e6cba265566db7f136718e1398c71cb581e1b2f464cac1ceedf4f3e274dc270003c670ad8d02c4558b2f8e39edea2775c9e232c7cb798b069e88",
     "xprv9s21ZrQH143K4aERa2bq7559eMCCEs2QmmqVjUuzfy5eAeDX4mqZffkYwpzGQRE2YEEeLVRoH4CSHxianrFaVnMN2RYaPUZJhJx8S5j6puX"),
    ("f585c11aec520db57dd353c69554b21a89b20fb0650966fa0a9d6f74fd989d8f",
     "void come effort suffer camp survey warrior heavy shoot primary clutch crush open amazing screen patrol group space point ten exist slush involve unfold",
     "01f5bced59dec48e362f2c45b5de68b9fd6c92c6634f44d6d40aab69056506f0e35524a518034ddc1192e1dacd32c1ed3eaa3c3b131c88ed8e7e54c49a5d0998",
     "xprv9s21ZrQH143K39rnQJknpH1WEPFJrzmAqqasiDcVrNuk926oizzJDDQkdiTvNPr2FYDYzWgiMiC63YmfPAa2oPyNB23r2g7d1yiK6WpqaQS"),
]

# BIP32 — vetor de teste 1 (semente 000102...0f).
BIP32_VECTOR1 = {
    "seed": "000102030405060708090a0b0c0d0e0f",
    "m": (
        "xpub661MyMwAqRbcFtXgS5sYJABqqG9YLmC4Q1Rdap9gSE8NqtwybGhePY2gZ29ESFjqJoCu1Rupje8YtGqsefD265TMg7usUDFdp6W1EGMcet8",
        "xprv9s21ZrQH143K3QTDL4LXw2F7HEK3wJUD2nW2nRk4stbPy6cq3jPPqjiChkVvvNKmPGJxWUtg6LnF5kejMRNNU3TGtRBeJgk33yuGBxrMPHi",
    ),
    "m/0'": (
        "xpub68Gmy5EdvgibQVfPdqkBBCHxA5htiqg55crXYuXoQRKfDBFA1WEjWgP6LHhwBZeNK1VTsfTFUHCdrfp1bgwQ9xv5ski8PX9rL2dZXvgGDnw",
        "xprv9uHRZZhk6KAJC1avXpDAp4MDc3sQKNxDiPvvkX8Br5ngLNv1TxvUxt4cV1rGL5hj6KCesnDYUhd7oWgT11eZG7XnxHrnYeSvkzY7d2bhkJ7",
    ),
    "m/0'/1": (
        "xpub6ASuArnXKPbfEwhqN6e3mwBcDTgzisQN1wXN9BJcM47sSikHjJf3UFHKkNAWbWMiGj7Wf5uMash7SyYq527Hqck2AxYysAA7xmALppuCkwQ",
        "xprv9wTYmMFdV23N2TdNG573QoEsfRrWKQgWeibmLntzniatZvR9BmLnvSxqu53Kw1UmYPxLgboyZQaXwTCg8MSY3H2EU4pWcQDnRnrVA1xe8fs",
    ),
}

# BIP84 — vetores da especificação (frase "abandon ... about", senha vazia).
BIP84_VECTOR = {
    "mnemonic": "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about",
    "rootpriv": "zprvAWgYBBk7JR8Gjrh4UJQ2uJdG1r3WNRRfURiABBE3RvMXYSrRJL62XuezvGdPvG6GFBZduosCc1YP5wixPox7zhZLfiUm8aunE96BBa4Kei5",
    "rootpub": "zpub6jftahH18ngZxLmXaKw3GSZzZsszmt9WqedkyZdezFtWRFBZqsQH5hyUmb4pCEeZGmVfQuP5bedXTB8is6fTv19U1GQRyQUKQGUTzyHACMF",
    "account_xprv": "zprvAdG4iTXWBoARxkkzNpNh8r6Qag3irQB8PzEMkAFeTRXxHpbF9z4QgEvBRmfvqWvGp42t42nvgGpNgYSJA9iefm1yYNZKEm7z6qUWCroSQnE",
    "account_xpub": "zpub6rFR7y4Q2AijBEqTUquhVz398htDFrtymD9xYYfG1m4wAcvPhXNfE3EfH1r1ADqtfSdVCToUG868RvUUkgDKf31mGDtKsAYz2oz2AGutZYs",
    "keys": [
        # (caminho, WIF, chave pública, endereço)
        ("m/84'/0'/0'/0/0", "KyZpNDKnfs94vbrwhJneDi77V6jF64PWPF8x5cdJb8ifgg2DUc9d",
         "0330d54fd0dd420a6e5f8d3624f5f3482cae350f79d5f0753bf5beef9c2d91af3c",
         "bc1qcr8te4kr609gcawutmrza0j4xv80jy8z306fyu"),
        ("m/84'/0'/0'/0/1", "Kxpf5b8p3qX56DKEe5NqWbNUP9MnqoRFzZwHRtsFqhzuvUJsYZCy",
         "03e775fd51f0dfb8cd865d9ff1cca2a158cf651fe997fdc9fee9c1d3b5e995ea77",
         "bc1qnjg0jd8228aq7egyzacy8cys3knf9xvrerkf9g"),
        ("m/84'/0'/0'/1/0", "KxuoxufJL5csa1Wieb2kp29VNdn92Us8CoaUG3aGtPtcF3AzeXvF",
         "03025324888e429ab8e3dbaf1f7802648b9cd01e9b418485c5fa4c1b9b5700e1a6",
         "bc1q8c6fshw2dlwun7ekn9qwf37cu2rn755upcp6el"),
    ],
    "master_fingerprint": "73c5da0a",
}

# RIPEMD-160 — vetores da página oficial dos autores.
RIPEMD160_VECTORS = [
    (b"", "9c1185a5c5e9fc54612808977ee8f548b2258d31"),
    (b"a", "0bdc9d2d256b3ee9daae347be6f4dc835a467ffe"),
    (b"abc", "8eb208f7e05d987a9b044a8e98c6b087f15a0bfc"),
    (b"message digest", "5d0689ef49d2fae572b881b123a85ffa21595f36"),
    (b"abcdefghijklmnopqrstuvwxyz", "f71c27109c692c1b56bbdceb5b9d2865b3708dbc"),
    (b"abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq",
     "12a053384a9c0c88e405a06c27dcf49ada62eb2b"),
    (b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
     "b0e20b6e3116640286ed3a87a5713079b21f5189"),
    (b"1234567890" * 8, "9b752e45573d4b39f4dbd3323cab82bf63326bfb"),
]

# BECH32 (BIP173) — strings válidas e inválidas da especificação.
BECH32_VALID = [
    "A12UEL5L",
    "a12uel5l",
    "an83characterlonghumanreadablepartthatcontainsthenumber1andtheexcludedcharactersbio1tt5tgs",
    "abcdef1qpzry9x8gf2tvdw0s3jn54khce6mua7lmqqqxw",
    "11qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqc8247j",
    "split1checkupstagehandshakeupstreamerranterredcaperred2y9e3w",
    "?1ezyfcl",
]
BECH32_INVALID = [
    "\x201nwldj5",
    "\x7f1axkwrx",
    "\x801eym55h",
    "an84characterslonghumanreadablepartthatcontainsthenumber1andtheexcludedcharactersbio1569pvx",
    "pzry9x0s0muk",
    "1pzry9x0s0muk",
    "x1b4n0q5v",
    "li1dgmt3",
    "de1lg7wt\xff",
    "A1G7SGD8",
    "10a06t8",
    "1qzzfhee",
]
# Endereços SegWit v0 válidos: (endereço, scriptPubKey em hex = versão + tamanho + programa).
SEGWIT_V0_VALID = [
    ("BC1QW508D6QEJXTDG4Y5R3ZARVARY0C5XW7KV8F3T4", "0014751e76e8199196d454941c45d1b3a323f1433bd6"),
    ("tb1qrp33g0q5c5txsp9arysrx4k6zdkfs4nce4xj0gdcccefvpysxf3q0sl5k7",
     "00201863143c14c5166804bd19203356da136c985678cd4d27a1b8c6329604903262"),
    ("tb1qqqqqp399et2xygdj5xreqhjjvcmzhxw4aywxecjdzew6hylgvsesrxh6hy",
     "0020000000c4a5cad46221b2a187905e5266362b99d5e91c6ce24d165dab93e86433"),
]
SEGWIT_V0_INVALID = [
    ("bc", "tc1qw508d6qejxtdg4y5r3zarvary0c5xw7kg3g4ty"),           # prefixo inválido
    ("bc", "bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t5"),           # checksum inválido
    ("bc", "BC13W508D6QEJXTDG4Y5R3ZARVARY0C5XW7KN40WF2"),           # versão inválida
    ("bc", "bc1rw5uspcuh"),                                          # programa curto
    ("bc", "BC1QR508D6QEJXTDG4Y5R3ZARVARYV98GJ9P"),                 # tamanho inválido p/ v0
    ("tb", "tb1qrp33g0q5c5txsp9arysrx4k6zdkfs4nce4xj0gdcccefvpysxf3q0sL5k7"),  # maiúsc./minúsc.
    ("tb", "tb1qrp33g0q5c5txsp9arysrx4k6zdkfs4nce4xj0gdcccefvpysxf3pjxtptv"),  # preenchimento
    ("bc", "bc1gmk9yu"),                                             # dados vazios
]

# secp256k1 — múltiplos conhecidos do gerador G.
SECP_KNOWN_MULTIPLES = [
    (2, 0xC6047F9441ED7D6D3045406E95C07CD85C778E4B8CEF3CA7ABAC09B95C709EE5,
     0x1AE168FEA63DC339A3C58419466CEAEEF7F632653266D0E1236431A950CFE52A),
    (3, 0xF9308A019258C31049344F85F89D5229B531C845836F99B08601F113BCE036F9,
     0x388F7B0F632DE8140FE337E62A37F3566500A99934C2231B6CB9FD7584B8E672),
]


def run_self_tests(verbose: bool = True, out: Callable[[str], None] = print) -> bool:
    """Roda todos os testes. Devolve True se todos passaram."""
    results = []  # type: List[Tuple[str, bool, str]]

    def check(name: str, fn: Callable[[], object]) -> None:
        try:
            ok = fn()
            detail = "" if ok else "resultado diferente do esperado"
            ok = bool(ok)
        except Exception as exc:  # qualquer exceção conta como falha
            ok, detail = False, "%s: %s" % (type(exc).__name__, exc)
        results.append((name, ok, detail))
        if verbose:
            out("  [%s] %s%s" % ("OK" if ok else "FALHOU", name, (" — " + detail) if detail else ""))

    # Lista de palavras
    check("lista BIP39: 2048 palavras e SHA-256 igual ao arquivo oficial",
          lambda: len(WORDLIST) == 2048 and wordlist_sha256() == WORDLIST_SHA256)
    check("lista BIP39: ordem alfabética e 4 primeiras letras únicas",
          lambda: WORDLIST == sorted(WORDLIST) and len({w[:4] for w in WORDLIST}) == 2048)

    # d20
    def d20_ok() -> bool:
        expected = "1234567890ABCDEF"
        got = "".join(d20_to_hex(r) or "" for r in range(1, 17))
        rejected = all(d20_to_hex(r) is None for r in range(17, 21))
        refuses = True
        for bad in (0, 21, -1):
            try:
                d20_to_hex(bad)
                refuses = False
            except ValueError:
                pass
        return got == expected and rejected and refuses and len(set(D20_TO_HEX.values())) == 16
    check("d20 -> hex: 1-9, 10=0, 11-16=A-F, 17-20 rejeitados, 0 e 21 recusados", d20_ok)

    # RIPEMD-160
    check("RIPEMD-160: %d vetores oficiais" % len(RIPEMD160_VECTORS),
          lambda: all(ripemd160(m).hex() == h for m, h in RIPEMD160_VECTORS))

    # secp256k1
    check("secp256k1: G está na curva e N·G = infinito",
          lambda: is_on_curve(SECP_G) and point_mul(SECP_N) is None)
    check("secp256k1: 2·G e 3·G conhecidos",
          lambda: all(point_mul(k) == (x, y) for k, x, y in SECP_KNOWN_MULTIPLES))

    # bech32
    def bech32_valid_ok() -> bool:
        for s in BECH32_VALID:
            bech32_decode(s)
        return True

    def bech32_invalid_ok() -> bool:
        for s in BECH32_INVALID:
            try:
                bech32_decode(s)
                return False
            except ValueError:
                pass
        return True

    def segwit_ok() -> bool:
        for addr, script in SEGWIT_V0_VALID:
            hrp = addr[:2].lower()
            prog = segwit_v0_decode(hrp, addr)
            if bytes([0, len(prog)]).hex() + prog.hex() != script:
                return False
            if segwit_v0_encode(hrp, prog) != addr.lower():
                return False
        for hrp, addr in SEGWIT_V0_INVALID:
            try:
                segwit_v0_decode(hrp, addr)
                return False
            except ValueError:
                pass
        return True

    check("bech32: %d strings válidas" % len(BECH32_VALID), bech32_valid_ok)
    check("bech32: %d strings inválidas recusadas" % len(BECH32_INVALID), bech32_invalid_ok)
    check("endereços SegWit v0: %d válidos e %d inválidos" % (len(SEGWIT_V0_VALID), len(SEGWIT_V0_INVALID)),
          segwit_ok)

    # BIP39 (Trezor)
    def trezor_ok() -> bool:
        for ent_hex, phrase, seed_hex, xprv in TREZOR_VECTORS:
            words = entropy_to_mnemonic(bytes.fromhex(ent_hex))
            if " ".join(words) != phrase:
                return False
            if mnemonic_to_entropy(phrase.split()).hex() != ent_hex:
                return False
            seed = mnemonic_to_seed(words, "TREZOR")
            if seed.hex() != seed_hex:
                return False
            if master_key_from_seed(seed).serialize("xprv") != xprv:
                return False
        return True
    check("BIP39: %d vetores Trezor (palavras, semente com senha \"TREZOR\", xprv)" % len(TREZOR_VECTORS),
          trezor_ok)

    # BIP32 vetor 1
    def bip32_ok() -> bool:
        master = master_key_from_seed(bytes.fromhex(BIP32_VECTOR1["seed"]))
        for path in ("m", "m/0'", "m/0'/1"):
            key = derive_path(master, path) if path != "m" else master
            xpub, xprv = BIP32_VECTOR1[path]
            if key.neutered().serialize("xpub") != xpub or key.serialize("xprv") != xprv:
                return False
        # derivação pública (CKDpub) de m/0'/1 a partir da xpub de m/0'
        parent = derive_path(master, "m/0'").neutered()
        return derive_public_child(parent, 1).serialize("xpub") == BIP32_VECTOR1["m/0'/1"][0]
    check("BIP32: vetor 1 (m, m/0', m/0'/1 e derivação pública)", bip32_ok)

    # BIP84
    def bip84_ok() -> bool:
        v = BIP84_VECTOR
        words = v["mnemonic"].split()
        master = master_key_from_seed(mnemonic_to_seed(words))
        if master.serialize("zprv") != v["rootpriv"] or master.neutered().serialize("zpub") != v["rootpub"]:
            return False
        if master.fingerprint().hex() != v["master_fingerprint"]:
            return False
        account = derive_path(master, ACCOUNT_PATH)
        if account.serialize("zprv") != v["account_xprv"]:
            return False
        if account.neutered().serialize("zpub") != v["account_xpub"]:
            return False
        for path, wif, pub, addr in v["keys"]:
            key = derive_path(master, path)
            if wif_from_privkey(key.privkey) != wif or key.pubkey.hex() != pub:
                return False
            if p2wpkh_address(key.pubkey) != addr:
                return False
        info = build_wallet(mnemonic_to_entropy(words), n_receive=2, n_change=1)
        return ([a for _, a in info.receive] == [v["keys"][0][3], v["keys"][1][3]]
                and info.change[0][1] == v["keys"][2][3]
                and info.account_zpub == v["account_xpub"])
    check("BIP84: \"abandon ... about\" (zprv/zpub, /0/0, /0/1 e troco /1/0)", bip84_ok)

    # Casos de borda
    def edges_ok() -> bool:
        zeros = build_wallet(b"\x00" * 16, n_receive=1)
        ones = build_wallet(b"\xff" * 16, n_receive=1)
        return (" ".join(zeros.words) == "abandon " * 11 + "about"
                and " ".join(ones.words) == "zoo " * 11 + "wrong"
                and resolve_word("ABAN") == "abandon" and resolve_word("zoo") == "zoo")
    check("bordas: entropia toda 0 e toda 1, prefixos de 4 letras", edges_ok)

    failed = [r for r in results if not r[1]]
    if verbose:
        out("")
        if failed:
            out("  %d de %d testes FALHARAM. NÃO use este programa até descobrir o motivo." % (len(failed), len(results)))
        else:
            out("  Todos os %d testes passaram." % len(results))
    return not failed


def quick_self_test() -> bool:
    """Autoteste rápido rodado antes de qualquer comando: o vetor BIP84 principal."""
    try:
        check_wordlist()
        v = BIP84_VECTOR
        info = build_wallet(mnemonic_to_entropy(v["mnemonic"].split()), n_receive=1)
        return info.receive[0][1] == v["keys"][0][3] and info.account_zpub == v["account_xpub"]
    except Exception:
        return False


# =================================================================================================
# 11. AMBIENTE: AVISO DE REDE (heurística, só Linux)
# =================================================================================================


def network_warnings() -> List[str]:
    """Procura sinais de que o computador está conectado. Não é prova de nada: é um lembrete."""
    if not sys.platform.startswith("linux"):
        return []
    warnings = []
    try:
        with open("/proc/net/route") as fh:
            for line in fh.readlines()[1:]:
                f = line.split()
                if len(f) >= 4 and f[1] == "00000000" and int(f[3], 16) & 0x1:
                    warnings.append("existe uma rota padrão IPv4 (rede ativa na interface %s)" % f[0])
    except (OSError, ValueError):
        pass
    try:
        with open("/proc/net/ipv6_route") as fh:
            for line in fh:
                f = line.split()
                if len(f) >= 10 and f[0] == "0" * 32 and f[1] == "00" and f[9] != "lo":
                    flags = int(f[8], 16)
                    if flags & 0x1 and not flags & 0x200:
                        warnings.append("existe uma rota padrão IPv6 (rede ativa na interface %s)" % f[9])
    except (OSError, ValueError):
        pass
    try:
        for name in sorted(os.listdir("/sys/class/net")):
            if name == "lo":
                continue
            try:
                with open("/sys/class/net/%s/operstate" % name) as fh:
                    state = fh.read().strip()
            except OSError:
                continue
            if state == "up":
                kind = "Wi-Fi" if os.path.isdir("/sys/class/net/%s/wireless" % name) else "rede"
                warnings.append("a interface de %s %s está ligada (estado \"up\")" % (kind, name))
    except OSError:
        pass
    return warnings


# =================================================================================================
# 12. INTERFACE DE TEXTO (em português)
# =================================================================================================

AJUDA = """\
verificar_carteira.py %s — verificador offline das carteiras da cerimônia btc2myfamily

COMANDOS
  teste                 Roda todos os testes embutidos (vetores oficiais BIP39/BIP32/BIP84,
                        RIPEMD-160, bech32, secp256k1, tabela do d20). Rode antes de tudo.
  dados                 Digite as rolagens do d20 (uma por vez ou várias separadas por espaço).
                        17 a 20 são descartadas. Com 32 rolagens aceitas, mostra a carteira.
                        Comandos durante a digitação: "desfazer" apaga a última rolagem,
                        "sair" cancela.
  hex [HEX]             Usa os 32 caracteres hex da folha de rolagem (espaços são ignorados).
                        Prefira digitar sem o argumento: o programa pergunta, e a entropia não
                        fica no histórico do terminal.
  palavras              Teste de restauração: digite as 12 palavras do CARTÃO (inteiras ou só as
                        4 primeiras letras). O programa valida cada palavra e o checksum e
                        mostra os endereços — o primeiro tem que ser igual ao do cartão.
  recuperar             Emergência: UMA palavra do cartão está ilegível ou foi copiada errado.
                        Digite as 12 palavras usando ? no lugar da ilegível (ou todas, se não
                        souber qual está errada) e o endereço bc1q... do cartão. O programa testa
                        as 2048 palavras possíveis e mostra a frase que gera aquele endereço.
                        Pode levar alguns minutos num notebook antigo.
  --ajuda, -h           Mostra esta ajuda.

OPÇÕES
  --enderecos N         Quantos endereços de recebimento mostrar (padrão 3, de 1 a 20).

O QUE É MOSTRADO
  * a entropia em hex (em grupos de 4, como na folha de rolagem);
  * as 12 palavras numeradas, com a posição na lista (1-2048) e o índice que o Ian Coleman
    mostra em "Word Indexes" (0-2047, começa do zero);
  * a impressão digital da chave-mestra (master fingerprint);
  * a chave pública estendida da conta BIP84 m/84'/0'/0' (zpub) — é o "Account Extended Public
    Key" da aba BIP84 do Ian Coleman; serve para uma carteira só-de-observação (opcional);
  * os primeiros endereços de recebimento m/84'/0'/0'/0/0, /0/1, ...

O QUE NUNCA É MOSTRADO
  Chaves privadas, zprv, WIF ou a semente BIP39. O programa não grava arquivos e não usa a rede.

EXEMPLOS
  python3 verificar_carteira.py teste
  python3 verificar_carteira.py hex
  python3 verificar_carteira.py palavras --enderecos 5

Opção de desenvolvedor (usada pelo teste cruzado automático): --json imprime o resultado em JSON.
""" % VERSAO

LINE = "=" * 72


def banner(out: Callable[[str], None]) -> None:
    out(LINE)
    out(" VERIFICADOR DE CARTEIRAS — cerimônia btc2myfamily (versão %s)" % VERSAO)
    out(LINE)
    out(" * Rode SOMENTE no notebook desconectado (sem Wi-Fi, sem cabo de rede).")
    out(" * Este programa não usa a rede, não grava nada e nunca mostra chaves privadas.")
    out(" * As 12 palavras aparecem na tela: ninguém olhando, nenhum celular ou câmera.")
    out(LINE)


def print_network_warnings(out: Callable[[str], None]) -> None:
    warnings = network_warnings()
    if not warnings:
        return
    out("")
    out(" !!! ATENÇÃO: este computador parece estar CONECTADO a uma rede !!!")
    for w in warnings:
        out("     - " + w)
    out("     Desligue a rede (ou o Wi-Fi) antes de continuar. Se este é o computador")
    out("     online, PARE AGORA: as palavras nunca devem ser digitadas nele.")
    out("")


def print_wallet(info: WalletInfo, out: Callable[[str], None]) -> None:
    out("")
    out(LINE)
    out(" RESULTADO")
    out(LINE)
    out("")
    out(" Entropia (32 caracteres hex = 128 bits), em 8 grupos de 4 como na folha:")
    out("   " + group(info.entropy_hex, 4, "  "))
    out("")
    out(" As 12 palavras (lista oficial BIP39 em inglês):")
    out("")
    out("    Nº   PALAVRA     4 LETRAS   POSIÇÃO NA LISTA   ÍNDICE IAN COLEMAN")
    out("                                   (1 a 2048)          (0 a 2047)")
    for n, word in enumerate(info.words, 1):
        idx = WORD_INDEX[word]
        out("   %3d   %-10s  %-4s       %10d   %18d" % (n, word, word[:4].upper(), idx + 1, idx))
    out("")
    out(" \"Word Indexes\" (exatamente como o Ian Coleman mostra):")
    out("   " + ", ".join(str(i) for i in info.word_indexes))
    out("")
    out(" Impressão digital da chave-mestra (master fingerprint): %s" % info.master_fingerprint)
    out(" Caminho da conta BIP84: %s" % ACCOUNT_PATH)
    out(" Chave pública estendida da conta (zpub) — \"Account Extended Public Key\":")
    zpub = info.account_zpub
    out("   " + zpub[:56])
    out("   " + zpub[56:])
    out("")
    out(" Endereços de recebimento (públicos; o primeiro vai no cartão-cofre):")
    for path, addr in info.receive:
        out("   %-20s %s" % (path, addr))
        out("   %-20s %s" % ("", group(addr, 4, " ")))
    if info.change:
        out("")
        out(" Endereços de troco:")
        for path, addr in info.change:
            out("   %-20s %s" % (path, addr))
    out("")
    out(" CONFIRA: as palavras, o \"Account Extended Public Key\" da aba BIP84 e a tabela")
    out(" \"Derived Addresses\" do Ian Coleman precisam ser IDÊNTICOS ao que está acima.")
    out(LINE)


def offer_clear_screen(out: Callable[[str], None]) -> None:
    if not (sys.stdin.isatty() and sys.stdout.isatty()):
        return
    out("")
    try:
        answer = input(" Pressione Enter para LIMPAR a tela (ou digite m e Enter para manter): ")
    except EOFError:
        return
    if answer.strip().lower() not in ("m", "manter"):
        # \033[3J apaga o histórico de rolagem na maioria dos terminais; \033[H\033[2J limpa a tela.
        sys.stdout.write("\033[3J\033[H\033[2J")
        sys.stdout.flush()
        print(" Tela limpa. Para garantir, feche também esta janela do terminal.")


class InputClosed(Exception):
    """A entrada acabou (Ctrl+D ou fim do arquivo) antes de terminar."""


# No modo --json as perguntas vão para a saída de erro, para não misturar com o JSON.
_PROMPTS_TO_STDERR = False


def ask(prompt: str) -> str:
    if _PROMPTS_TO_STDERR:
        sys.stderr.write(prompt)
        sys.stderr.flush()
        line = sys.stdin.readline()
        if not line:
            raise InputClosed()
        return line.rstrip("\n")
    try:
        return input(prompt)
    except EOFError:
        raise InputClosed()


def read_dice(out: Callable[[str], None]) -> Optional[bytes]:
    out("")
    out(" MODO DADOS — digite o resultado de cada rolagem do d20 (1 a 20).")
    out("   Tabela: 1-9 = 1-9 | 10 = 0 | 11=A 12=B 13=C 14=D 15=E 16=F | 17-20 = role de novo")
    out("   Pode digitar várias separadas por espaço. \"desfazer\" apaga a última; \"sair\" cancela.")
    out("")
    entries = []  # type: List[Tuple[int, Optional[str]]]
    while True:
        digits = "".join(h for _, h in entries if h is not None)
        if len(digits) >= HEX_DIGITS:
            break
        line = ask(" Rolagem (aceitas %d/%d): " % (len(digits), HEX_DIGITS))
        tokens = line.replace(",", " ").replace(";", " ").split()
        for pos, token in enumerate(tokens):
            low = token.lower()
            if low in ("sair", "cancelar"):
                out(" Cancelado. Nada foi guardado.")
                return None
            if low in ("desfazer", "d", "u"):
                if entries:
                    roll, hx = entries.pop()
                    out("   desfeito: %d%s" % (roll, " (%s)" % hx if hx else " (rejeitada)"))
                else:
                    out("   nada para desfazer.")
                continue
            if not (token.isascii() and token.isdigit()):
                out("   %r não é um número; nada foi registrado a partir daqui nesta linha." % token)
                break
            roll = int(token)
            if not 1 <= roll <= 20:
                out("   %d não existe num d20 (use 1 a 20); nada foi registrado a partir daqui nesta linha." % roll)
                break
            hx = d20_to_hex(roll)
            entries.append((roll, hx))
            accepted = sum(1 for _, h in entries if h is not None)
            if hx is None:
                out("   %2d -> REJEITADA (17 a 20: role de novo)" % roll)
            else:
                out("   %2d -> %s   aceitas: %2d/%d" % (roll, hx, accepted, HEX_DIGITS))
            if accepted >= HEX_DIGITS:
                rest = tokens[pos + 1:]
                if rest:
                    out("   Já são 32 rolagens aceitas; ignorei o resto da linha: %s" % " ".join(rest))
                break
        digits = "".join(h for _, h in entries if h is not None)
        if digits:
            out("   hex até agora: %s" % group(digits, 4, "  "))
    rejected = sum(1 for _, h in entries if h is None)
    out("")
    out(" Pronto: %d rolagens no total (%d aceitas, %d %s)."
        % (len(entries), HEX_DIGITS, rejected, "rejeitada" if rejected == 1 else "rejeitadas"))
    out(" Compare o hex abaixo com a sua folha de rolagem, grupo por grupo.")
    return bytes.fromhex(digits)


def read_hex(argument: Optional[str], out: Callable[[str], None]) -> Optional[bytes]:
    if argument is not None:
        try:
            return parse_hex_entropy(argument)
        except ValueError as exc:
            out(" ERRO: %s" % exc)
            return None
    out("")
    out(" MODO HEX — digite os 32 caracteres da folha de rolagem (0-9 e A-F).")
    out(" Espaços entre os grupos são permitidos. Linha vazia cancela.")
    while True:
        line = ask(" Entropia hex: ")
        if not line.strip():
            out(" Cancelado.")
            return None
        try:
            return parse_hex_entropy(line)
        except ValueError as exc:
            out(" ERRO: %s Tente de novo." % exc)


def read_words(out: Callable[[str], None]) -> Optional[bytes]:
    out("")
    out(" MODO PALAVRAS (teste de restauração) — digite as 12 palavras do CARTÃO, na ordem.")
    out(" Pode digitar a palavra inteira ou só as 4 primeiras letras; maiúsculas ou minúsculas.")
    out(" Pode digitar uma por vez ou várias na mesma linha. \"desfazer\" apaga a última; \"sair\" cancela.")
    out("")
    words = []  # type: List[str]
    while True:
        while len(words) < 12:
            line = ask(" Palavra %d de 12: " % (len(words) + 1))
            for token in line.split():
                low = token.lower()
                if low in ("sair", "cancelar"):
                    out(" Cancelado.")
                    return None
                if low == "desfazer":
                    if words:
                        out("   desfeito: %s" % words.pop())
                    continue
                try:
                    word = resolve_word(token)
                except ValueError as exc:
                    out("   ERRO na palavra %d: %s" % (len(words) + 1, exc))
                    out("   (nada foi registrado a partir daqui nesta linha)")
                    break
                words.append(word)
                note = "" if word == token.lower() else "  (%s -> %s)" % (token, word)
                out("   %2d. %s%s" % (len(words), word, note))
                if word != token.lower() and len(token) > 4:
                    # Nem a palavra inteira nem só as 4 letras: talvez o CARTÃO esteja com a grafia
                    # errada (ex.: "ACTRES"). As 4 letras salvam a carteira, mas o cartão deve ficar certo.
                    out("       ATENÇÃO: %r não é a palavra completa. Se o cartão estiver escrito assim,"
                        % token)
                    out("       corrija a grafia no cartão para %s (letra por letra)." % word.upper())
                if len(words) == 12:
                    break
        try:
            return mnemonic_to_entropy(words)
        except ValueError as exc:
            out("")
            out(" ERRO: %s." % exc)
            out(" As 12 palavras existem na lista, mas a combinação não fecha a conta (checksum).")
            out(" Confira palavra por palavra com o cartão e com a tela do Ian Coleman.")
            again = ask(" Digitar todas de novo? (s/n): ")
            if again.strip().lower() not in ("s", "sim"):
                return None
            words = []


def run_recovery(out: Callable[[str], None]) -> Optional[bytes]:
    out("")
    out(" MODO RECUPERAR — uma palavra ilegível ou copiada errado.")
    out(" Digite as 12 palavras do cartão na ordem (inteiras ou 4 primeiras letras).")
    out(" Use ? no lugar da palavra ilegível. Se não souber qual está errada, digite todas")
    out(" como estão no cartão: o programa testa trocar cada uma (demora mais).")
    out("")
    words = []  # type: List[Optional[str]]
    while len(words) < 12:
        line = ask(" Palavra %d de 12 (ou ?): " % (len(words) + 1))
        for token in line.split():
            if token.lower() in ("sair", "cancelar"):
                out(" Cancelado.")
                return None
            if token == "?":
                words.append(None)
            else:
                try:
                    words.append(resolve_word(token))
                except ValueError as exc:
                    out("   ERRO na palavra %d: %s (use ? se estiver ilegível)" % (len(words) + 1, exc))
                    break
            if len(words) == 12:
                break
    if words.count(None) > 1:
        out(" ERRO: só dá para recuperar UMA palavra por vez. Procure ajuda antes de tentar outra coisa.")
        return None
    while True:
        addr = ask(" Endereço bc1q... do cartão (m/84'/0'/0'/0/0): ").strip()
        try:
            segwit_v0_decode("bc", addr)
            break
        except ValueError as exc:
            out("   ERRO: endereço inválido (%s). Confira cada caractere." % exc)
    out(" Procurando... (cada candidata exige o cálculo completo da carteira)")
    start = time.time()

    def progress(done: int, total: int) -> None:
        out("   %5.1f%%  (%d de %d candidatas, %.0f s)" % (100.0 * done / total, done, total, time.time() - start))

    found = recover_one_word(words, addr, progress)
    if not found:
        out("")
        out(" Nenhuma frase com UMA palavra trocada gera esse endereço.")
        out(" Confira o endereço (é o do cartão?) e se não há duas palavras erradas ou fora de ordem.")
        return None
    if len(found) > 1:
        out(" Atenção: mais de uma frase bate (muito improvável). Elas são mostradas a seguir:")
        for f in found:
            out("   " + " ".join(f))
    out(" Encontrada! A frase correta está no resultado abaixo — corrija o cartão com cuidado.")
    return mnemonic_to_entropy(found[0])  # type: ignore[arg-type]


def parse_args(argv: Sequence[str]) -> Tuple[Optional[str], Optional[str], int, bool]:
    """Devolve (comando, argumento_hex, número_de_endereços, json)."""
    command = None  # type: Optional[str]
    hex_parts = []  # type: List[str]
    n_addr = 3
    as_json = False
    i = 0
    args = list(argv)
    while i < len(args):
        a = args[i]
        if a in ("--ajuda", "-h", "--help", "ajuda"):
            return ("ajuda", None, n_addr, as_json)
        if a == "--json":
            as_json = True
        elif a.startswith("--enderecos") or a.startswith("--endereços"):
            if "=" in a:
                value = a.split("=", 1)[1]
            else:
                i += 1
                if i >= len(args):
                    raise ValueError("faltou o número depois de --enderecos")
                value = args[i]
            if not value.isdigit() or not 1 <= int(value) <= 20:
                raise ValueError("--enderecos precisa ser um número de 1 a 20")
            n_addr = int(value)
        elif a.startswith("-"):
            raise ValueError("opção desconhecida: %s" % a)
        elif command is None:
            if a not in ("teste", "dados", "hex", "palavras", "recuperar"):
                raise ValueError("comando desconhecido: %s" % a)
            command = a
        elif command == "hex":
            hex_parts.append(a)
        else:
            raise ValueError("argumento inesperado: %s" % a)
        i += 1
    return (command, " ".join(hex_parts) if hex_parts else None, n_addr, as_json)


def main(argv: Optional[Sequence[str]] = None) -> int:
    argv = sys.argv[1:] if argv is None else argv
    try:
        command, hex_arg, n_addr, as_json = parse_args(argv)
    except ValueError as exc:
        print("ERRO: %s. Use --ajuda para ver os comandos." % exc, file=sys.stderr)
        return 2
    if command is None or command == "ajuda":
        print(AJUDA)
        return 0 if command == "ajuda" else 2

    # No modo JSON a saída padrão é só o JSON; as mensagens vão para a saída de erro.
    global _PROMPTS_TO_STDERR
    _PROMPTS_TO_STDERR = as_json

    def out(msg: str) -> None:
        print(msg, file=sys.stderr if as_json else sys.stdout)

    try:
        check_wordlist()
    except RuntimeError as exc:
        out("ERRO GRAVE: %s. Este arquivo foi alterado ou corrompido. NÃO use." % exc)
        return 3

    if not as_json:
        banner(out)
    print_network_warnings(out)

    if command == "teste":
        out(" Rodando os testes embutidos (pode levar alguns segundos)...")
        out("")
        start = time.time()
        ok = run_self_tests(verbose=True, out=out)
        out("  Tempo: %.1f s" % (time.time() - start))
        return 0 if ok else 1

    if not quick_self_test():
        out("ERRO GRAVE: o autoteste rápido falhou. Rode \"teste\" para ver os detalhes. NÃO use.")
        return 3

    try:
        if command == "dados":
            entropy = read_dice(out)
        elif command == "recuperar":
            entropy = run_recovery(out)
        elif command == "hex":
            if hex_arg is not None and not as_json:
                out(" Dica: digitar a entropia na linha de comando deixa-a no histórico do terminal.")
                out(" Da próxima vez, use só \"hex\" e digite quando o programa pedir.")
            entropy = read_hex(hex_arg, out)
        else:
            entropy = read_words(out)
    except InputClosed:
        out("")
        out(" Entrada encerrada antes do fim. Nada foi calculado.")
        return 1
    if entropy is None:
        return 1

    info = build_wallet(entropy, n_receive=n_addr)
    if as_json:
        print(json.dumps(info.to_dict(), ensure_ascii=False))
        return 0
    print_wallet(info, out)
    offer_clear_screen(out)
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except KeyboardInterrupt:
        print("\n Interrompido (Ctrl+C). Nada foi gravado.")
        sys.exit(130)

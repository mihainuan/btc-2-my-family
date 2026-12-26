# -*- coding: utf-8 -*-
"""
Testes automáticos do verificar_carteira.py (só biblioteca padrão).

Rodar a partir da raiz do repositório:
    python3 -m unittest discover -s cerimonia -v

Cobrem os vetores oficiais (BIP39/Trezor, BIP32, BIP84, bech32/BIP173, RIPEMD-160, secp256k1),
a tabela do d20 e os casos de borda da cerimônia: checksum errado, palavra desconhecida, prefixos
de 4 letras, 31/33 caracteres hex, hex inválido, d20 fora do intervalo, entropia toda 0 e toda 1,
além da interface de linha de comando (com entrada simulada) e da garantia de que nenhuma chave
privada aparece na saída.
"""

import contextlib
import hashlib
import io
import json
import os
import sys
import unittest
from unittest import mock

sys.dont_write_bytecode = True  # não deixar __pycache__ para trás
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import verificar_carteira as vc  # noqa: E402

ABANDON_ABOUT = "abandon " * 11 + "about"


def run_cli(args, stdin_text=""):
    """Roda main() com entrada simulada e devolve (código de saída, stdout, stderr)."""
    out, err = io.StringIO(), io.StringIO()
    with mock.patch.object(sys, "stdin", io.StringIO(stdin_text)), \
            mock.patch.object(vc, "network_warnings", return_value=[]), \
            contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
        code = vc.main(args)
    return code, out.getvalue(), err.getvalue()


class TestWordlist(unittest.TestCase):
    def test_hash_and_size(self):
        self.assertEqual(len(vc.WORDLIST), 2048)
        self.assertEqual(vc.wordlist_sha256(), vc.WORDLIST_SHA256)
        self.assertEqual(vc.WORDLIST_SHA256,
                         "2f5eed53a4727b4bf8880d8f3f199efc90e58503646d9ff8eff3a2ed3b24dbda")

    def test_sorted_and_unique_prefixes(self):
        self.assertEqual(vc.WORDLIST, sorted(vc.WORDLIST))
        self.assertEqual(len({w[:4] for w in vc.WORDLIST}), 2048)
        self.assertEqual(vc.WORDLIST[0], "abandon")
        self.assertEqual(vc.WORDLIST[2047], "zoo")

    def test_tampered_wordlist_is_detected(self):
        with mock.patch.object(vc, "WORDLIST", vc.WORDLIST[:-1] + ["zzz"]):
            with self.assertRaises(RuntimeError):
                vc.check_wordlist()


class TestD20(unittest.TestCase):
    def test_mapping_matches_shared_contract(self):
        expected = {1: "1", 2: "2", 3: "3", 4: "4", 5: "5", 6: "6", 7: "7", 8: "8", 9: "9",
                    10: "0", 11: "A", 12: "B", 13: "C", 14: "D", 15: "E", 16: "F"}
        for roll, hx in expected.items():
            self.assertEqual(vc.d20_to_hex(roll), hx)
        for roll in (17, 18, 19, 20):
            self.assertIsNone(vc.d20_to_hex(roll))

    def test_out_of_range(self):
        for bad in (0, 21, -1, 100):
            with self.assertRaises(ValueError):
                vc.d20_to_hex(bad)
        for bad in (1.0, "5", True, None):
            with self.assertRaises(ValueError):
                vc.d20_to_hex(bad)  # type: ignore[arg-type]

    def test_shared_ts_table_is_identical(self):
        """Confere a tabela com packages/shared/src/dice.ts (se o arquivo existir no repositório)."""
        ts = os.path.join(os.path.dirname(__file__), "..", "packages", "shared", "src", "dice.ts")
        if not os.path.exists(ts):
            self.skipTest("dice.ts não encontrado")
        with open(ts, encoding="utf-8") as fh:
            text = fh.read()
        for roll, hx in vc.D20_TO_HEX.items():
            self.assertIn("%d: '%s'," % (roll, hx), text)


class TestRipemd160(unittest.TestCase):
    def test_official_vectors(self):
        for msg, digest in vc.RIPEMD160_VECTORS:
            self.assertEqual(vc.ripemd160(msg).hex(), digest, msg)

    def test_million_a(self):
        self.assertEqual(vc.ripemd160(b"a" * 1000000).hex(),
                         "52783243c1697bdbe16d37f97f68f08325dc1528")

    def test_against_hashlib_when_available(self):
        try:
            hashlib.new("ripemd160", b"")
        except (ValueError, TypeError):
            self.skipTest("ripemd160 indisponível no hashlib deste sistema")
        for n in list(range(0, 130)) + [1000, 4096]:
            data = bytes((i * 7 + n) & 0xFF for i in range(n))
            self.assertEqual(vc.ripemd160(data), hashlib.new("ripemd160", data).digest(), n)


class TestSecp256k1(unittest.TestCase):
    def test_generator_and_order(self):
        self.assertTrue(vc.is_on_curve(vc.SECP_G))
        self.assertIsNone(vc.point_mul(vc.SECP_N))
        self.assertEqual(vc.point_mul(1), vc.SECP_G)

    def test_known_multiples(self):
        for k, x, y in vc.SECP_KNOWN_MULTIPLES:
            self.assertEqual(vc.point_mul(k), (x, y))

    def test_n_minus_1_is_negation(self):
        x, y = vc.point_mul(vc.SECP_N - 1)
        self.assertEqual((x, y), (vc.SECP_GX, vc.SECP_P - vc.SECP_GY))
        self.assertIsNone(vc.point_add(vc.SECP_G, (x, y)))

    def test_add_is_consistent_with_mul(self):
        a, b = 123456789, 987654321
        self.assertEqual(vc.point_add(vc.point_mul(a), vc.point_mul(b)), vc.point_mul(a + b))
        self.assertEqual(vc.point_add(vc.point_mul(a), vc.point_mul(a)), vc.point_mul(2 * a))

    def test_point_compression_roundtrip(self):
        for k in (1, 2, 3, 0xDEADBEEF, vc.SECP_N - 2):
            pt = vc.point_mul(k)
            self.assertEqual(vc.parse_point(vc.serialize_point(pt)), pt)

    def test_invalid_private_key(self):
        for k in (0, vc.SECP_N, vc.SECP_N + 1):
            with self.assertRaises(ValueError):
                vc.pubkey_from_privkey(k)


class TestBech32(unittest.TestCase):
    def test_valid_strings(self):
        for s in vc.BECH32_VALID:
            vc.bech32_decode(s)

    def test_invalid_strings(self):
        for s in vc.BECH32_INVALID:
            with self.assertRaises(ValueError, msg=repr(s)):
                vc.bech32_decode(s)

    def test_segwit_v0(self):
        for addr, script in vc.SEGWIT_V0_VALID:
            hrp = addr[:2].lower()
            prog = vc.segwit_v0_decode(hrp, addr)
            self.assertEqual(bytes([0, len(prog)]).hex() + prog.hex(), script)
            self.assertEqual(vc.segwit_v0_encode(hrp, prog), addr.lower())
        for hrp, addr in vc.SEGWIT_V0_INVALID:
            with self.assertRaises(ValueError, msg=addr):
                vc.segwit_v0_decode(hrp, addr)

    def test_single_typo_is_detected(self):
        addr = "bc1qcr8te4kr609gcawutmrza0j4xv80jy8z306fyu"
        for i in range(4, len(addr)):
            for c in vc.BECH32_CHARSET:
                if c == addr[i]:
                    continue
                typo = addr[:i] + c + addr[i + 1:]
                with self.assertRaises(ValueError):
                    vc.segwit_v0_decode("bc", typo)

    def test_p2wpkh_address_length_is_42(self):
        info = vc.build_wallet(bytes(range(16)), n_receive=5)
        for _, addr in info.receive:
            self.assertEqual(len(addr), 42)
            self.assertTrue(addr.startswith("bc1q"))


class TestBase58(unittest.TestCase):
    def test_roundtrip_and_leading_zeros(self):
        for data in (b"", b"\x00", b"\x00\x00\x01", b"hello world", bytes(range(40))):
            self.assertEqual(vc.b58decode(vc.b58encode(data)), data)
        self.assertEqual(vc.b58encode(b"\x00\x00\x01"), "112")

    def test_check(self):
        s = vc.b58check_encode(b"\x80" + b"\x01" * 32)
        self.assertEqual(vc.b58check_decode(s), b"\x80" + b"\x01" * 32)
        bad = s[:-1] + ("1" if s[-1] != "1" else "2")
        with self.assertRaises(ValueError):
            vc.b58check_decode(bad)


class TestBip39(unittest.TestCase):
    def test_trezor_vectors(self):
        self.assertEqual(len(vc.TREZOR_VECTORS), 24)
        for ent_hex, phrase, seed_hex, xprv in vc.TREZOR_VECTORS:
            with self.subTest(entropy=ent_hex):
                words = vc.entropy_to_mnemonic(bytes.fromhex(ent_hex))
                self.assertEqual(" ".join(words), phrase)
                self.assertEqual(vc.mnemonic_to_entropy(phrase.split()).hex(), ent_hex)
                seed = vc.mnemonic_to_seed(words, "TREZOR")
                self.assertEqual(seed.hex(), seed_hex)
                self.assertEqual(vc.master_key_from_seed(seed).serialize("xprv"), xprv)

    def test_passphrase_changes_everything(self):
        words = ABANDON_ABOUT.split()
        self.assertNotEqual(vc.mnemonic_to_seed(words), vc.mnemonic_to_seed(words, "TREZOR"))

    def test_all_zero_and_all_one_entropy(self):
        self.assertEqual(" ".join(vc.entropy_to_mnemonic(b"\x00" * 16)), ABANDON_ABOUT)
        self.assertEqual(" ".join(vc.entropy_to_mnemonic(b"\xff" * 16)), "zoo " * 11 + "wrong")

    def test_wrong_checksum(self):
        with self.assertRaises(ValueError) as ctx:
            vc.mnemonic_to_entropy(["abandon"] * 12)
        self.assertIn("checksum", str(ctx.exception))

    def test_swapped_words_detected_or_changes_address(self):
        """Trocar duas palavras de lugar: ou o checksum pega, ou o endereço muda."""
        info = vc.build_wallet(bytes.fromhex("0123456789abcdef0123456789abcdef"), n_receive=1)
        swapped = info.words[:]
        swapped[0], swapped[1] = swapped[1], swapped[0]
        try:
            ent = vc.mnemonic_to_entropy(swapped)
        except ValueError:
            return
        self.assertNotEqual(vc.build_wallet(ent, n_receive=1).receive, info.receive)

    def test_unknown_word(self):
        words = ABANDON_ABOUT.split()
        words[3] = "bitcoin"
        with self.assertRaises(ValueError) as ctx:
            vc.mnemonic_to_entropy(words)
        self.assertIn("palavra 4", str(ctx.exception))

    def test_wrong_word_count(self):
        for n in (11, 13, 0):
            with self.assertRaises(ValueError):
                vc.mnemonic_to_entropy(["abandon"] * n)

    def test_resolve_word_prefixes(self):
        self.assertEqual(vc.resolve_word("ABAN"), "abandon")
        self.assertEqual(vc.resolve_word("aban"), "abandon")
        self.assertEqual(vc.resolve_word("Abandon"), "abandon")
        self.assertEqual(vc.resolve_word("abando"), "abandon")
        self.assertEqual(vc.resolve_word("zoo"), "zoo")
        self.assertEqual(vc.resolve_word("act"), "act")  # palavra de 3 letras exata
        self.assertEqual(vc.resolve_word("acti"), "action")
        for typed, word in (("WRON", "wrong"), ("ABOU", "about")):
            self.assertEqual(vc.resolve_word(typed), word)
        # toda palavra da lista é reconhecida pelas suas 4 primeiras letras
        for w in vc.WORDLIST:
            self.assertEqual(vc.resolve_word(w[:4].upper()), w)

    def test_resolve_word_errors(self):
        for bad in ("", "ab", "xyzw", "abandonx", "abanxyz", "açaí", "ab1c", "bitcoin"):
            with self.assertRaises(ValueError, msg=bad):
                vc.resolve_word(bad)
        with self.assertRaises(ValueError) as ctx:
            vc.resolve_word("abanxyz")
        self.assertIn("abandon", str(ctx.exception))  # sugere a palavra certa


class TestHexEntropy(unittest.TestCase):
    def test_exactly_32(self):
        self.assertEqual(vc.parse_hex_entropy("0" * 32), b"\x00" * 16)
        self.assertEqual(vc.parse_hex_entropy("abcd " * 8), bytes.fromhex("abcd" * 8))
        self.assertEqual(vc.parse_hex_entropy("ABCD-ABCD-" * 4), bytes.fromhex("abcd" * 8))

    def test_31_and_33(self):
        with self.assertRaises(ValueError) as ctx:
            vc.parse_hex_entropy("0" * 31)
        self.assertIn("31", str(ctx.exception))
        with self.assertRaises(ValueError) as ctx:
            vc.parse_hex_entropy("0" * 33)
        self.assertIn("PRIMEIROS", str(ctx.exception))

    def test_invalid_characters(self):
        for bad in ("G" + "0" * 31, "0x" + "0" * 30, "0" * 31 + "!", "O" * 32):
            with self.assertRaises(ValueError):
                vc.parse_hex_entropy(bad)


class TestBip32(unittest.TestCase):
    def test_vector1(self):
        master = vc.master_key_from_seed(bytes.fromhex(vc.BIP32_VECTOR1["seed"]))
        for path in ("m", "m/0'", "m/0'/1"):
            key = master if path == "m" else vc.derive_path(master, path)
            xpub, xprv = vc.BIP32_VECTOR1[path]
            self.assertEqual(key.neutered().serialize("xpub"), xpub, path)
            self.assertEqual(key.serialize("xprv"), xprv, path)

    def test_public_derivation_matches_private(self):
        master = vc.master_key_from_seed(bytes.fromhex(vc.BIP32_VECTOR1["seed"]))
        parent = vc.derive_path(master, "m/0'")
        for i in range(3):
            self.assertEqual(vc.derive_public_child(parent.neutered(), i).pubkey,
                             vc.derive_private_child(parent, i).pubkey)

    def test_hardened_public_derivation_refused(self):
        master = vc.master_key_from_seed(bytes(16))
        with self.assertRaises(ValueError):
            vc.derive_public_child(master.neutered(), vc.HARDENED)

    def test_public_key_cannot_serialize_as_private(self):
        master = vc.master_key_from_seed(bytes(16))
        with self.assertRaises(ValueError):
            master.neutered().serialize("zprv")

    def test_parse_path(self):
        self.assertEqual(vc.parse_path("m/84'/0'/0'"), [84 + vc.HARDENED, vc.HARDENED, vc.HARDENED])
        self.assertEqual(vc.parse_path("m/0h/1"), [vc.HARDENED, 1])
        with self.assertRaises(ValueError):
            vc.parse_path("84'/0'")


class TestBip84(unittest.TestCase):
    def setUp(self):
        self.v = vc.BIP84_VECTOR
        self.master = vc.master_key_from_seed(vc.mnemonic_to_seed(self.v["mnemonic"].split()))

    def test_root_and_account_keys(self):
        self.assertEqual(self.master.serialize("zprv"), self.v["rootpriv"])
        self.assertEqual(self.master.neutered().serialize("zpub"), self.v["rootpub"])
        account = vc.derive_path(self.master, "m/84'/0'/0'")
        self.assertEqual(account.serialize("zprv"), self.v["account_xprv"])
        self.assertEqual(account.neutered().serialize("zpub"), self.v["account_xpub"])
        self.assertEqual(self.master.fingerprint().hex(), "73c5da0a")

    def test_addresses_and_keys(self):
        for path, wif, pub, addr in self.v["keys"]:
            key = vc.derive_path(self.master, path)
            self.assertEqual(vc.wif_from_privkey(key.privkey), wif)
            self.assertEqual(key.pubkey.hex(), pub)
            self.assertEqual(vc.p2wpkh_address(key.pubkey), addr)

    def test_build_wallet(self):
        info = vc.build_wallet(b"\x00" * 16, n_receive=2, n_change=1)
        self.assertEqual(info.words, ABANDON_ABOUT.split())
        self.assertEqual(info.account_zpub, self.v["account_xpub"])
        self.assertEqual([a for _, a in info.receive],
                         ["bc1qcr8te4kr609gcawutmrza0j4xv80jy8z306fyu",
                          "bc1qnjg0jd8228aq7egyzacy8cys3knf9xvrerkf9g"])
        self.assertEqual(info.receive[0][0], "m/84'/0'/0'/0/0")
        self.assertEqual(info.change, [("m/84'/0'/0'/1/0", "bc1q8c6fshw2dlwun7ekn9qwf37cu2rn755upcp6el")])
        self.assertEqual(info.word_indexes, [0] * 11 + [3])
        self.assertEqual(info.master_fingerprint, "73c5da0a")

    def test_build_wallet_all_ones(self):
        info = vc.build_wallet(b"\xff" * 16, n_receive=1)
        self.assertEqual(info.word_indexes, [2047] * 11 + [2037])
        self.assertTrue(info.account_zpub.startswith("zpub"))
        self.assertTrue(info.receive[0][1].startswith("bc1q"))


class TestRecovery(unittest.TestCase):
    ADDR0 = "bc1qcr8te4kr609gcawutmrza0j4xv80jy8z306fyu"

    def test_illegible_word_marked(self):
        words = ABANDON_ABOUT.split()
        words[5] = None
        self.assertEqual(vc.recover_one_word(words, self.ADDR0), [ABANDON_ABOUT.split()])

    def test_wrong_word_unknown_position(self):
        """Uma palavra copiada errado, sem saber qual: testa as 12 posições (leva ~20 s)."""
        info = vc.build_wallet(bytes.fromhex("9e885d952ad362caeb4efe34a8e91bd2"), n_receive=1)
        wrong = info.words[:]
        wrong[7] = "zoo" if wrong[7] != "zoo" else "abandon"
        found = vc.recover_one_word(wrong, info.receive[0][1])
        self.assertEqual(found, [info.words])

    def test_two_unknown_refused_and_bad_address(self):
        words = ABANDON_ABOUT.split()
        words[0] = words[1] = None
        with self.assertRaises(ValueError):
            vc.recover_one_word(words, self.ADDR0)
        with self.assertRaises(ValueError):
            vc.recover_one_word(ABANDON_ABOUT.split(), self.ADDR0[:-1] + "x")

    def test_cli_recovery(self):
        stdin = "abandon abandon ? " + "abandon " * 8 + "about\n" + self.ADDR0 + "\n"
        code, out, _ = run_cli(["recuperar"], stdin)
        self.assertEqual(code, 0)
        self.assertIn("Encontrada", out)
        self.assertIn("0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3", out)


class TestSelfTests(unittest.TestCase):
    def test_run_self_tests_passes(self):
        lines = []
        self.assertTrue(vc.run_self_tests(verbose=True, out=lines.append))
        self.assertTrue(any("Todos os" in line for line in lines))
        self.assertTrue(vc.quick_self_test())

    def test_run_self_tests_detects_corruption(self):
        with mock.patch.object(vc, "BIP84_VECTOR", dict(vc.BIP84_VECTOR, account_xpub="zpubERRADA")):
            self.assertFalse(vc.run_self_tests(verbose=False))
            self.assertFalse(vc.quick_self_test())


class TestCli(unittest.TestCase):
    PRIVATE_MARKERS = ("zprv", "xprv", "KyZpNDKn", "Kxpf5b8p", "KxuoxufJ")

    def assert_no_private(self, text):
        for marker in self.PRIVATE_MARKERS:
            self.assertNotIn(marker, text)

    def test_help(self):
        code, out, _ = run_cli(["--ajuda"])
        self.assertEqual(code, 0)
        self.assertIn("palavras", out)

    def test_unknown_command(self):
        code, _, err = run_cli(["gerar"])
        self.assertEqual(code, 2)
        self.assertIn("comando desconhecido", err)

    def test_teste(self):
        code, out, _ = run_cli(["teste"])
        self.assertEqual(code, 0)
        self.assertNotIn("FALHOU", out)

    def test_hex_argument(self):
        code, out, _ = run_cli(["hex", "0000 0000 0000 0000 0000 0000 0000 0000"])
        self.assertEqual(code, 0)
        self.assertIn("bc1qcr8te4kr609gcawutmrza0j4xv80jy8z306fyu", out)
        self.assertIn("zpub6rFR7y4Q2AijBEqTUquhVz398htDFrtymD9xYYfG1m4wAcvPhXNfE3EfH1r1ADqtfSdVCToUG868RvUUkgDKf31mGDtKsAYz2oz2AGutZYs"[:56], out)
        self.assertIn("0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3", out)
        self.assert_no_private(out)

    def test_hex_prompt_retries_until_valid(self):
        code, out, _ = run_cli(["hex"], "123\n" + "G" * 32 + "\n" + "F" * 32 + "\n")
        self.assertEqual(code, 0)
        self.assertIn("vieram 3", out)
        self.assertIn("não são hexadecimais", out)
        self.assertIn("zoo", out)

    def test_hex_33_refused(self):
        code, out, _ = run_cli(["hex", "0" * 33])
        self.assertEqual(code, 1)
        self.assertIn("exatamente 32", out)

    def test_dice_mode(self):
        # "21" é recusado e descarta o resto da linha (o "5" não conta); depois vêm 33 "10".
        rolls = " ".join(["17", "21", "5"]) + "\n" + " ".join(["10"] * 33) + "\n"
        code, out, _ = run_cli(["dados"], rolls)
        self.assertEqual(code, 0)
        self.assertIn("REJEITADA", out)
        self.assertIn("21 não existe num d20", out)
        self.assertIn(ABANDON_ABOUT.split()[0], out)
        self.assertIn("bc1qcr8te4kr609gcawutmrza0j4xv80jy8z306fyu", out)
        self.assertIn("ignorei o resto", out)  # 33 "10" -> o último é ignorado
        self.assert_no_private(out)

    def test_dice_undo_and_cancel(self):
        code, out, _ = run_cli(["dados"], "5 desfazer sair\n")
        self.assertEqual(code, 1)
        self.assertIn("desfeito: 5", out)
        self.assertIn("Cancelado", out)

    def test_dice_eof(self):
        code, out, _ = run_cli(["dados"], "1 2 3\n")
        self.assertEqual(code, 1)
        self.assertIn("Entrada encerrada", out)

    def test_words_mode_with_prefixes(self):
        code, out, _ = run_cli(["palavras", "--enderecos", "2"], "ABAN " * 11 + "ABOU\n")
        self.assertEqual(code, 0)
        self.assertIn("bc1qnjg0jd8228aq7egyzacy8cys3knf9xvrerkf9g", out)
        self.assertNotIn("m/84'/0'/0'/0/2", out)

    def test_words_mode_bad_checksum_then_retry(self):
        stdin = "abandon " * 12 + "\ns\n" + ABANDON_ABOUT + "\n"
        code, out, _ = run_cli(["palavras"], stdin)
        self.assertEqual(code, 0)
        self.assertIn("checksum inválido", out)
        self.assertIn("bc1qcr8te4kr609gcawutmrza0j4xv80jy8z306fyu", out)

    def test_words_mode_unknown_word_is_reasked(self):
        stdin = "abandon bitcoin\n" + "abandon " * 10 + "about\n"
        code, out, _ = run_cli(["palavras"], stdin)
        self.assertEqual(code, 0)
        self.assertIn("ERRO na palavra 2", out)

    def test_words_mode_warns_about_misspelled_card(self):
        # "abandn" não resolve; "abando" resolve para "abandon", mas merece um aviso de grafia.
        stdin = "abando " + "abandon " * 10 + "abou\n"
        code, out, _ = run_cli(["palavras"], stdin)
        self.assertEqual(code, 0)
        self.assertIn("corrija a grafia no cartão para ABANDON", out)
        self.assertEqual(out.count("ATENÇÃO: "), 1)  # "abou" (4 letras) não gera aviso

    def test_dice_mode_rejects_non_ascii_digits(self):
        # "²" e "١" passam em str.isdigit(), mas não são rolagens: não pode dar erro interno.
        code, out, _ = run_cli(["dados"], "\u00b2\n\u0661\nsair\n")
        self.assertEqual(code, 1)
        self.assertEqual(out.count("não é um número"), 2)

    def test_json_output(self):
        code, out, err = run_cli(["--json", "--enderecos", "1", "hex", "F" * 32])
        self.assertEqual(code, 0)
        data = json.loads(out)
        self.assertEqual(data["words"], ["zoo"] * 11 + ["wrong"])
        self.assertEqual(len(data["receive"]), 1)
        self.assert_no_private(out + err)

    def test_enderecos_validation(self):
        for bad in (["--enderecos", "0", "teste"], ["--enderecos", "21", "teste"], ["--enderecos"]):
            code, _, err = run_cli(bad)
            self.assertEqual(code, 2, bad)

    def test_network_warning_is_shown(self):
        out = io.StringIO()
        with mock.patch.object(vc, "network_warnings", return_value=["rota padrão IPv4 (eth0)"]), \
                contextlib.redirect_stdout(out):
            vc.print_network_warnings(print)
        self.assertIn("CONECTADO", out.getvalue())

    def test_network_warnings_never_crash(self):
        self.assertIsInstance(vc.network_warnings(), list)


if __name__ == "__main__":
    unittest.main()

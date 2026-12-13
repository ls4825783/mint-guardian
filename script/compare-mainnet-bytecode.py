#!/usr/bin/env python3
"""Compare a local MintGuardian build with the BSC mainnet runtime code.

Solidity writes each `immutable` into the runtime bytecode at deploy time, and
appends a CBOR metadata trailer (source hash + solc version). This script
strips the trailer and blanks the canonical Agent ID address so those two
expected differences are not treated as a source mismatch.

Exit 0 when the executable bytecode matches test/fixtures/bsc-mainnet-mintguardian.hex.
"""

import sys
from pathlib import Path

CANONICAL = bytes.fromhex("60b9262456de011f7d15a54cdd8c48baaa8b022f")
ZERO_ADDR = b"\x00" * 20


def load_hex(path: Path) -> bytes:
    text = path.read_text().strip()
    if text.startswith("0x") or text.startswith("0X"):
        text = text[2:]
    return bytes.fromhex(text)


def strip_metadata(code: bytes) -> bytes:
    if len(code) < 2:
        raise SystemExit("bytecode is too short to contain a metadata trailer")
    meta_len = int.from_bytes(code[-2:], "big")
    if meta_len < 1 or meta_len + 2 > len(code):
        raise SystemExit("metadata length prefix is not plausible")
    start = len(code) - 2 - meta_len
    trailer = code[start:]
    # solc 0.8.19 CBOR starts with the IPFS marker and ends with the solc version.
    if not trailer.startswith(bytes.fromhex("a264697066735822")):
        raise SystemExit("metadata trailer is not the solc IPFS CBOR this repo expects")
    if not trailer.endswith(bytes.fromhex("64736f6c63430008130033")):
        raise SystemExit("metadata trailer does not record solc 0.8.19")
    return code[:start]


def main() -> None:
    if len(sys.argv) != 3:
        raise SystemExit(
            "usage: compare-mainnet-bytecode.py <local-deployed-bytecode.hex> <mainnet-runtime.hex>"
        )
    local = strip_metadata(load_hex(Path(sys.argv[1])))
    chain = strip_metadata(load_hex(Path(sys.argv[2])))
    if chain.count(CANONICAL) < 2:
        raise SystemExit(
            "mainnet bytecode does not contain the canonical Agent ID address at least twice"
        )
    if local.count(CANONICAL) != 0:
        raise SystemExit(
            "local bytecode already contains the canonical address; "
            "forge inspect should leave immutables unfilled"
        )
    normalized = chain.replace(CANONICAL, ZERO_ADDR)
    if local != normalized:
        raise SystemExit(
            "local MintGuardian bytecode does not match the BSC mainnet runtime code "
            f"(local {len(local)} bytes, mainnet {len(normalized)} bytes after normalization)"
        )
    print(
        f"match: {len(local)} bytes of executable bytecode agree with "
        "0xEF4318fB3fDc9de236E8Fdc9C1Bdd2AA67e272F2 after filling immutables "
        "and ignoring the metadata hash"
    )


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Reconstroi PNGs aprovados sem modificar seus bytes; falha se houver divergencia."""
from __future__ import annotations

import base64
import hashlib
import json
from pathlib import Path
import struct

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "docs" / "imagens_aprovadas_capitulo_III.json"


def git_blob_sha(data: bytes) -> str:
    payload = b"blob " + str(len(data)).encode("ascii") + b"\0" + data
    return hashlib.sha1(payload).hexdigest()


def verify_png(data: bytes, page: dict) -> None:
    page_id = page["pagina"]
    if len(data) != page["tamanho_bytes"]:
        raise ValueError(f"Pagina {page_id}: tamanho divergente")
    if not data.startswith(b"\x89PNG\r\n\x1a\n") or len(data) < 24:
        raise ValueError(f"Pagina {page_id}: PNG invalido")
    width, height = struct.unpack(">II", data[16:24])
    if not width or not height:
        raise ValueError(f"Pagina {page_id}: dimensoes PNG invalidas")
    if hashlib.sha256(data).hexdigest() != page["sha256"]:
        raise ValueError(f"Pagina {page_id}: SHA256 diferente do original aprovado")
    if git_blob_sha(data) != page["git_blob_sha1"]:
        raise ValueError(f"Pagina {page_id}: SHA do Git diferente do original")


def main() -> None:
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    pages = manifest["pages"]
    if sorted(p["pagina"] for p in pages) != ["01", "02", "03", "04", "05", "10A"]:
        raise ValueError("Catalogo alterado: somente as seis paginas aprovadas podem ser publicadas")

    originals: list[tuple[Path, bytes, str]] = []
    for page in pages:
        pid = page["pagina"]
        stage = ROOT / ".approved-image-transfer" / pid
        destination = ROOT / page["arquivo_destino"]
        if stage.exists():
            parts = sorted(stage.glob("part_*.b64"))
            expected = [f"part_{i:03d}.b64" for i in range(page["fragmentos"])]
            if [p.name for p in parts] != expected:
                raise ValueError(f"Pagina {pid}: partes ausentes, duplicadas ou inesperadas")
            encoded = b"".join(p.read_bytes() for p in parts)
            data = base64.b64decode(encoded, validate=True)
        elif destination.exists():
            data = destination.read_bytes()
        else:
            raise FileNotFoundError(f"Pagina {pid}: nem partes nem PNG original foram encontrados")

        verify_png(data, page)
        if destination.exists() and destination.read_bytes() != data:
            raise ValueError(f"Pagina {pid}: nao sobrescrever arquivo existente diferente")
        originals.append((destination, data, pid))

    # Escreve os seis arquivos somente apos validar todos os originais.
    for destination, data, pid in originals:
        destination.parent.mkdir(parents=True, exist_ok=True)
        if not destination.exists():
            destination.write_bytes(data)
        print(f"OK {pid}: {destination.relative_to(ROOT)} ({len(data)} bytes)")

    print("Seis imagens aprovadas conferidas; nenhuma foi alterada ou recomprimida.")


if __name__ == "__main__":
    main()

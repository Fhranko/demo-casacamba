"""Genera una imagen QR por cada mesa, apuntando a /mesa/{id} en el frontend.

Uso:
    python scripts/generar_qr_mesas.py [base_url]

Por defecto usa http://localhost:5173 (servidor de desarrollo de Vite).
"""

import json
import sys
from pathlib import Path

import qrcode

ROOT = Path(__file__).resolve().parent.parent
DATA_PATH = ROOT / "app" / "data" / "mesas.json"
OUTPUT_DIR = Path(__file__).resolve().parent / "output"


def main():
    base_url = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:5173"
    base_url = base_url.rstrip("/")

    with open(DATA_PATH, "r", encoding="utf-8") as f:
        mesas = json.load(f)["mesas"]

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    for mesa in mesas:
        url = f"{base_url}/mesa/{mesa['id']}"
        imagen = qrcode.make(url)
        destino = OUTPUT_DIR / f"mesa_{mesa['id']}.png"
        imagen.save(destino)
        print(f"Mesa {mesa['id']} ({mesa['nombre']}): {url} -> {destino}")


if __name__ == "__main__":
    main()

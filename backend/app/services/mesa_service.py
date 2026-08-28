import json
from pathlib import Path

from app.config import settings
from app.models import ConsumoMesa, ItemConsumo, MesaResumen

DATA_PATH = Path(__file__).resolve().parent.parent / "data" / "mesas.json"


def _cargar_mesas() -> list[dict]:
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        return json.load(f)["mesas"]


def listar_mesas() -> list[MesaResumen]:
    return [MesaResumen(id=m["id"], nombre=m["nombre"]) for m in _cargar_mesas()]


def obtener_consumo(mesa_id: int) -> ConsumoMesa | None:
    mesas = _cargar_mesas()
    mesa = next((m for m in mesas if m["id"] == mesa_id), None)
    if mesa is None:
        return None

    items = []
    subtotal = 0.0
    for raw in mesa["items"]:
        item_subtotal = raw["cantidad"] * raw["precio_unitario"]
        subtotal += item_subtotal
        items.append(
            ItemConsumo(
                nombre=raw["nombre"],
                cantidad=raw["cantidad"],
                precio_unitario=raw["precio_unitario"],
                subtotal=round(item_subtotal, 2),
            )
        )

    costo_servicio = settings.service_charge_amount if items else 0.0
    total = round(subtotal + costo_servicio, 2)

    return ConsumoMesa(
        mesa_id=mesa["id"],
        nombre_mesa=mesa["nombre"],
        items=items,
        subtotal=round(subtotal, 2),
        costo_servicio=costo_servicio,
        total=total,
        moneda=settings.currency,
    )

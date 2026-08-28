"""Cliente de la pasarela Qpos.

FASE B (pendiente): reemplazar las funciones de este modulo por las llamadas
reales a Qpos en cuanto se comparta la documentacion de sus endpoints
(autenticacion, generacion de QR de pago y consulta de estado). Por ahora
devuelven una respuesta simulada para poder probar el flujo de UI de punta a
punta sin bloquear el resto del prototipo.
"""

import base64
import io
import uuid

import qrcode

# Almacen en memoria solo para el placeholder: cuenta cuantas veces se
# consulto el estado de cada transaccion para simular, de forma predecible,
# que la primera consulta encuentra el pago pendiente y la segunda ya lo
# encuentra acreditado.
_transacciones: dict[str, int] = {}

CONSULTAS_PARA_APROBAR_DEMO = 2


def generar_qr(mesa_id: int, total: float) -> dict:
    """PLACEHOLDER: simula la creacion de un QR de pago en Qpos."""
    id_transaccion = f"DEMO-{uuid.uuid4().hex[:10].upper()}"
    _transacciones[id_transaccion] = 0

    contenido_qr = f"QPOS-DEMO|mesa={mesa_id}|total={total}|tx={id_transaccion}"
    imagen = qrcode.make(contenido_qr)
    buffer = io.BytesIO()
    imagen.save(buffer, format="PNG")
    qr_base64 = base64.b64encode(buffer.getvalue()).decode("ascii")

    return {
        "id_transaccion": id_transaccion,
        "qr_imagen_base64": qr_base64,
        "estado": "pendiente",
    }


def consultar_estado(id_transaccion: str) -> dict:
    """PLACEHOLDER: la primera consulta responde pendiente, la segunda pagado."""
    consultas = _transacciones.get(id_transaccion)
    if consultas is None:
        return {"id_transaccion": id_transaccion, "estado": "no_encontrado"}

    consultas += 1
    _transacciones[id_transaccion] = consultas
    estado = "pagado" if consultas >= CONSULTAS_PARA_APROBAR_DEMO else "pendiente"
    return {"id_transaccion": id_transaccion, "estado": estado}

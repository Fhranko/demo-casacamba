from pydantic import BaseModel


class ItemConsumo(BaseModel):
    nombre: str
    cantidad: int
    precio_unitario: float
    subtotal: float


class MesaResumen(BaseModel):
    id: int
    nombre: str


class ConsumoMesa(BaseModel):
    mesa_id: int
    nombre_mesa: str
    items: list[ItemConsumo]
    subtotal: float
    costo_servicio: float
    total: float
    moneda: str


class SolicitudPago(BaseModel):
    mesa_id: int
    total: float


class RespuestaQR(BaseModel):
    id_transaccion: str
    qr_imagen_base64: str
    estado: str


class EstadoPago(BaseModel):
    id_transaccion: str
    estado: str

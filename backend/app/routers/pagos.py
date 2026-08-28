from fastapi import APIRouter

from app.models import EstadoPago, RespuestaQR, SolicitudPago
from app.services import qpos_service

router = APIRouter(prefix="/api/pagos", tags=["pagos"])


@router.post("/generar-qr", response_model=RespuestaQR)
def generar_qr(solicitud: SolicitudPago):
    return qpos_service.generar_qr(solicitud.mesa_id, solicitud.total)


@router.get("/{id_transaccion}/estado", response_model=EstadoPago)
def consultar_estado(id_transaccion: str):
    return qpos_service.consultar_estado(id_transaccion)

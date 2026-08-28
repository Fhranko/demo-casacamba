from fastapi import APIRouter, HTTPException

from app.models import ConsumoMesa, MesaResumen
from app.services import mesa_service

router = APIRouter(prefix="/api/mesas", tags=["mesas"])


@router.get("", response_model=list[MesaResumen])
def listar_mesas():
    return mesa_service.listar_mesas()


@router.get("/{mesa_id}/consumo", response_model=ConsumoMesa)
def obtener_consumo(mesa_id: int):
    consumo = mesa_service.obtener_consumo(mesa_id)
    if consumo is None:
        raise HTTPException(status_code=404, detail="Mesa no encontrada")
    return consumo

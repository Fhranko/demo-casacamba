# Demo: Pago de mesa vía QR — Casa del Camba

Prototipo del flujo de pago en mesa: el cliente escanea el QR de su mesa, revisa su
consumo (con el costo de servicio ya incluido), ingresa una propina y genera un QR
de pago. Ver el plan completo en `okay-iniciemos-con-esto-hidden-hinton.md` para
contexto de alcance y fases.

## Backend (FastAPI)

```
cd backend
python -m venv .venv
source .venv/Scripts/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

- `GET /api/mesas` — lista las mesas demo.
- `GET /api/mesas/{id}/consumo` — detalle de consumo + costo de servicio + total.
- `POST /api/pagos/generar-qr` — genera el QR de pago (placeholder hasta Fase B con Qpos).
- `GET /api/pagos/{id_transaccion}/estado` — consulta el estado del pago.

Copia `.env.example` a `.env` cuando se conecte la integración real con Qpos (Fase B).

## Frontend (React + Vite)

```
cd frontend
npm install
npm run dev
```

- `/mesa/:id` — cuenta de la mesa (consumo + costo de servicio).
- `/mesa/:id/pago` — propina + QR de pago + consulta de estado.
- `/qa-mesas` — **panel de pruebas del prototipo** (no es parte del producto final):
  permite elegir entre las 4 mesas demo sin escanear un QR físico.

## Generar los QR físicos de mesa

```
cd backend
source .venv/Scripts/activate
python scripts/generar_qr_mesas.py [url_base_frontend]
```

Genera un PNG por mesa en `backend/scripts/output/`, apuntando a `/mesa/{id}`.

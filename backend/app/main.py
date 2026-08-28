import socket

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.routers import mesas, pagos

app = FastAPI(title="Casa del Camba - Pago en mesa (demo)")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(mesas.router)
app.include_router(pagos.router)


@app.get("/api/health")
def health():
    return {"status": "ok"}


def _detectar_ip_lan() -> str:
    """Obtiene la IP de esta PC en la red local (sin depender de tener internet real)."""
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("8.8.8.8", 80))
        return s.getsockname()[0]
    except OSError:
        return "127.0.0.1"
    finally:
        s.close()


@app.get("/api/config")
def obtener_config():
    """Usado por el panel de pruebas para armar los QR con una URL alcanzable
    desde el celular, sin importar si el panel se abrio via localhost o via IP."""
    return {"lan_ip": _detectar_ip_lan(), "frontend_port": 5173}

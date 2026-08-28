import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { getConfig, getMesas } from "../api/client";
import Marca from "../components/Marca";

export default function PanelPruebas() {
  const [mesas, setMesas] = useState([]);
  const [baseUrl, setBaseUrl] = useState(null);

  useEffect(() => {
    getMesas().then(setMesas).catch(() => setMesas([]));
    getConfig()
      .then((cfg) => setBaseUrl(`http://${cfg.lan_ip}:${cfg.frontend_port}`))
      .catch(() => setBaseUrl(window.location.origin));
  }, []);

  return (
    <div className="page">
      <Marca etiqueta="Prototipo" titulo="QR de mesas (simulados)" />

      <p className="muted" style={{ maxWidth: 420, marginBottom: 20 }}>
        Escanea uno de estos QR con la camara de tu celular para simular el QR
        fisico que estaria pegado en cada mesa. Tu celular debe estar en la
        misma red Wi-Fi que esta PC. Las URL se arman con la IP de esta PC en
        la red, no con "localhost", para que funcionen desde otro dispositivo.
      </p>

      {!baseUrl ? (
        <p className="muted">Detectando la IP de esta PC en la red...</p>
      ) : (
        <div className="qa-list">
          {mesas.map((mesa) => {
            const url = `${baseUrl}/mesa/${mesa.id}`;
            return (
              <div className="card qa-card" key={mesa.id}>
                <p className="section-title">{mesa.nombre}</p>
                <QRCodeSVG value={url} size={180} className="qa-card__qr" />
                <p className="muted qa-card__url">{url}</p>
                <Link to={`/mesa/${mesa.id}`} className="button button--ghost">
                  Abrir aqui mismo
                </Link>
              </div>
            );
          })}
        </div>
      )}

      <p className="muted" style={{ marginTop: 24 }}>
        Esta pantalla es solo para pruebas del prototipo y no forma parte del producto final.
      </p>
    </div>
  );
}

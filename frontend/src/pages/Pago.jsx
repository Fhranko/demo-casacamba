import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { consultarEstadoPago, generarQRPago, getConsumoMesa } from "../api/client";
import Marca from "../components/Marca";

export default function Pago() {
  const { mesaId } = useParams();
  const location = useLocation();

  const OPCIONES_PROPINA = ["10", "13", "15"];

  const [consumo, setConsumo] = useState(location.state?.consumo ?? null);
  const [opcionPropina, setOpcionPropina] = useState("10");
  const [porcentajeOtro, setPorcentajeOtro] = useState("");
  const [pago, setPago] = useState(null);
  const [estado, setEstado] = useState(null);
  const [haConsultado, setHaConsultado] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [consultando, setConsultando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!consumo) {
      getConsumoMesa(mesaId)
        .then(setConsumo)
        .catch(() => setError("No se pudo cargar el consumo de la mesa."));
    }
  }, [mesaId, consumo]);

  if (error) {
    return (
      <div className="page">
        <Marca titulo="Pago de mesa" />
        <p className="center-message">{error}</p>
      </div>
    );
  }

  if (!consumo) {
    return (
      <div className="page">
        <Marca titulo="Pago de mesa" />
        <p className="center-message">Cargando...</p>
      </div>
    );
  }

  const porcentajePropina =
    opcionPropina === "otro" ? Number(porcentajeOtro) || 0 : Number(opcionPropina);
  const propinaNum = Math.round(consumo.subtotal * (porcentajePropina / 100) * 100) / 100;
  const totalFinal = consumo.total + propinaNum;

  async function handleGenerarQR() {
    setCargando(true);
    setError(null);
    try {
      const respuesta = await generarQRPago(Number(mesaId), totalFinal);
      setPago(respuesta);
      setEstado(respuesta.estado);
    } catch {
      setError("No se pudo generar el QR de pago. Intenta nuevamente.");
    } finally {
      setCargando(false);
    }
  }

  async function handleConsultarEstado() {
    if (!pago) return;
    setConsultando(true);
    try {
      const respuesta = await consultarEstadoPago(pago.id_transaccion);
      setEstado(respuesta.estado);
      setHaConsultado(true);
    } catch {
      setError("No se pudo consultar el estado del pago.");
    } finally {
      setConsultando(false);
    }
  }

  return (
    <div className="page">
      <Marca titulo="Pago de mesa" />

      <div className="card">
        <p className="section-title">Resumen</p>
        <div className="totals__row">
          <span>Consumo + servicio</span>
          <span>
            {consumo.moneda} {consumo.total.toFixed(2)}
          </span>
        </div>
        <div className="totals__row">
          <span>Propina ({porcentajePropina || 0}%)</span>
          <span>
            {consumo.moneda} {propinaNum.toFixed(2)}
          </span>
        </div>
        <div className="totals__row totals__row--final">
          <span>Total a pagar</span>
          <span>
            {consumo.moneda} {totalFinal.toFixed(2)}
          </span>
        </div>
      </div>

      {!pago && (
        <div className="card">
          <div className="field">
            <label>¿Deseas dejar una propina?</label>
            <div className="chip-group">
              {OPCIONES_PROPINA.map((opcion) => (
                <button
                  key={opcion}
                  type="button"
                  className={`chip${opcionPropina === opcion ? " chip--active" : ""}`}
                  onClick={() => setOpcionPropina(opcion)}
                >
                  {opcion}%
                </button>
              ))}
              <button
                type="button"
                className={`chip${opcionPropina === "otro" ? " chip--active" : ""}`}
                onClick={() => setOpcionPropina("otro")}
              >
                Otro
              </button>
            </div>
            {opcionPropina === "otro" && (
              <input
                style={{ marginTop: 12 }}
                type="number"
                inputMode="decimal"
                min="0"
                step="1"
                placeholder="Ingresa el porcentaje, ej. 12"
                value={porcentajeOtro}
                onChange={(e) => setPorcentajeOtro(e.target.value)}
                autoFocus
              />
            )}
          </div>
          <button className="button" onClick={handleGenerarQR} disabled={cargando}>
            {cargando ? "Generando QR..." : "Generar QR de pago"}
          </button>
        </div>
      )}

      {pago && estado === "pagado" && (
        <div className="card" style={{ textAlign: "center" }}>
          <p className="section-title">¡Gracias!</p>
          <p style={{ fontSize: 17, lineHeight: 1.5, margin: "8px 0 0" }}>
            Pago recibido correctamente. Gracias por tu visita, ¡esperamos
            tenerte de vuelta pronto!
          </p>
        </div>
      )}

      {pago && estado !== "pagado" && (
        <div className="card" style={{ textAlign: "center" }}>
          <p className="section-title">Escanea para pagar</p>
          <img
            className="qr-image"
            src={`data:image/png;base64,${pago.qr_imagen_base64}`}
            alt="QR de pago"
          />
          <EstadoPill estado={estado} />

          {haConsultado && estado === "pendiente" && (
            <p className="notice notice--pendiente">
              Tu pago aún no ha sido completado. Inténtalo de nuevo en unos
              segundos.
            </p>
          )}

          <div style={{ marginTop: 18 }}>
            <button className="button button--ghost" onClick={handleConsultarEstado} disabled={consultando}>
              {consultando ? "Consultando..." : "Consultar estado de pago"}
            </button>
          </div>
        </div>
      )}

      {error && <p className="center-message">{error}</p>}
    </div>
  );
}

function EstadoPill({ estado }) {
  if (!estado) return null;
  const clase =
    estado === "pagado"
      ? "status-pill status-pill--pagado"
      : estado === "pendiente"
        ? "status-pill status-pill--pendiente"
        : "status-pill status-pill--error";
  const texto =
    estado === "pagado" ? "Pago confirmado" : estado === "pendiente" ? "Pendiente de pago" : "Sin datos";
  return <span className={clase}>{texto}</span>;
}


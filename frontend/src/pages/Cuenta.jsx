import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getConsumoMesa } from "../api/client";
import Marca from "../components/Marca";

export default function Cuenta() {
  const { mesaId } = useParams();
  const navigate = useNavigate();
  const [consumo, setConsumo] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;
    setConsumo(null);
    setError(null);
    getConsumoMesa(mesaId)
      .then((data) => activo && setConsumo(data))
      .catch(() => activo && setError("No se pudo cargar el consumo de la mesa."));
    return () => {
      activo = false;
    };
  }, [mesaId]);

  if (error) {
    return (
      <div className="page">
        <Marca titulo="Tu cuenta" />
        <p className="center-message">{error}</p>
      </div>
    );
  }

  if (!consumo) {
    return (
      <div className="page">
        <Marca titulo="Tu cuenta" />
        <p className="center-message">Cargando cuenta...</p>
      </div>
    );
  }

  if (consumo.items.length === 0) {
    return (
      <div className="page">
        <Marca titulo={consumo.nombre_mesa} />
        <div className="card" style={{ textAlign: "center" }}>
          <p className="section-title">¡Bienvenido!</p>
          <p style={{ fontSize: 17, lineHeight: 1.5, margin: "8px 0 0" }}>
            ¿Listo para pedir? Uno de nuestros meseros te atenderá enseguida.
            Estamos muy felices de tenerte por acá.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <Marca titulo="Tu cuenta" />
      <div className="card">
        <p className="section-title">{consumo.nombre_mesa}</p>
        {consumo.items.map((item, idx) => (
          <div className="item-row" key={idx}>
            <div>
              <div className="item-row__name">{item.nombre}</div>
              <div className="item-row__qty">x{item.cantidad}</div>
            </div>
            <div className="item-row__amount">
              {consumo.moneda} {item.subtotal.toFixed(2)}
            </div>
          </div>
        ))}

        <div className="totals">
          <div className="totals__row">
            <span>Subtotal</span>
            <span>
              {consumo.moneda} {consumo.subtotal.toFixed(2)}
            </span>
          </div>
          <div className="totals__row">
            <span>Costo de servicio</span>
            <span>
              {consumo.moneda} {consumo.costo_servicio.toFixed(2)}
            </span>
          </div>
          <div className="totals__row totals__row--final">
            <span>Total</span>
            <span>
              {consumo.moneda} {consumo.total.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <div className="card">
        <button
          className="button"
          onClick={() => navigate(`/mesa/${mesaId}/pago`, { state: { consumo } })}
        >
          Confirmar y continuar
        </button>
      </div>
    </div>
  );
}

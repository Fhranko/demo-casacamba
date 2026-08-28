const BASE_URL = "/api";

async function request(path, options) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!response.ok) {
    throw new Error(`Error ${response.status} al llamar ${path}`);
  }
  return response.json();
}

export function getMesas() {
  return request("/mesas");
}

export function getConfig() {
  return request("/config");
}

export function getConsumoMesa(mesaId) {
  return request(`/mesas/${mesaId}/consumo`);
}

export function generarQRPago(mesaId, total) {
  return request("/pagos/generar-qr", {
    method: "POST",
    body: JSON.stringify({ mesa_id: mesaId, total }),
  });
}

export function consultarEstadoPago(idTransaccion) {
  return request(`/pagos/${idTransaccion}/estado`);
}

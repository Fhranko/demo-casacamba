import { Route, Routes } from "react-router-dom";
import Cuenta from "./pages/Cuenta";
import Pago from "./pages/Pago";
import PanelPruebas from "./dev/PanelPruebas";

export default function App() {
  return (
    <Routes>
      <Route path="/mesa/:mesaId" element={<Cuenta />} />
      <Route path="/mesa/:mesaId/pago" element={<Pago />} />
      <Route path="/qa-mesas" element={<PanelPruebas />} />
      <Route path="*" element={<Vacio />} />
    </Routes>
  );
}

function Vacio() {
  return (
    <div className="page">
      <p className="center-message">Escanea el QR de tu mesa para ver tu cuenta.</p>
    </div>
  );
}

import logo from "../assets/logo-casa-del-camba.png";

export default function Marca({ titulo, etiqueta }) {
  return (
    <div className="brand">
      <img src={logo} alt="Casa del Camba" className="brand__logo" />
      {etiqueta && <span className="brand__mark">{etiqueta}</span>}
      {titulo && <h1 className="brand__title">{titulo}</h1>}
    </div>
  );
}

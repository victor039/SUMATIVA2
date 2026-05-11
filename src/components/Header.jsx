import { FaTools } from "react-icons/fa";

function Header() {
  return (
    <header className="header">
      <h1>
        <FaTools />
        Gestor de Incidencias Tecnológicas
      </h1>

      <p>
        Sistema profesional para el seguimiento
        y control de incidencias.
      </p>
    </header>
  );
}

export default Header;
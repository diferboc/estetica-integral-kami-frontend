import { Link, useLocation } from "react-router-dom";

function BottomNav() {
  const location = useLocation();

  return (
    <nav className="bottom-nav">
      
      <Link
        to="/"
        className={location.pathname === "/" ? "active" : ""}
      >
        <span className="nav-icon">🏠</span>
        Inicio
      </Link>

      <Link
        to="/servicios"
        className={location.pathname === "/servicios" ? "active" : ""}
      >
        <span className="nav-icon">💄</span>
        Servicios
      </Link>

      <Link
        to="/contacto"
        className={location.pathname === "/contacto" ? "active" : ""}
      >
        <span className="nav-icon">📞</span>
        Contacto
      </Link>

      <Link
        to="/dashboard"
        className={location.pathname === "/dashboard" ? "active" : ""}
      >
        <span className="nav-icon">📊</span>
        Dashboard
      </Link>

    </nav>
  );
}

export default BottomNav;
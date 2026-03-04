import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="has-bottom-nav">
      <div className="page home-content">

        <h1>Bienvenida a Kami</h1>

        <div className="home-grid">

          <Link to="/dashboard" className="home-card">
            <span className="home-icon">📊</span>
            Dashboard
          </Link>

          <Link to="/gestion-citas" className="home-card">
            <span className="home-icon">📅</span>
            Gestión de Citas
          </Link>

          <Link to="/inventario" className="home-card">
            <span className="home-icon">📦</span>
            Inventario
          </Link>

          <Link to="/colaboradoras" className="home-card">
            <span className="home-icon">👩‍💼</span>
            Colaboradoras
          </Link>

        </div>

      </div>
    </div>
  );
}

export default Home;
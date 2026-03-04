import { useLocation, useNavigate, Link } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const hideBack =
    location.pathname === "/" ||
    location.pathname === "/home";

  return (
   <header className="navbar">
  {!hideBack && (
    <button onClick={() => navigate(-1)} className="btn-back">←</button>
  )}

  <div className="navbar-content-horizontal">
    <img src="/img/logokamipRINCIPAL.png" alt="Logo Kami" className="navbar-logo" />
    <span className="navbar-title">Sala de Belleza Integral Kami</span>
  </div>
</header>
  );
}

export default Navbar;
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.add("centered");
    return () => document.body.classList.remove("centered");
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/home", { replace: true });
  };

  return (
    <div className="login-container">
      <div className="card login-card">

        <div className="logo-wrapper">
          <img
            src="/img/logokamipRINCIPAL.png"
            alt="Estética Integral Kami"
          />
        </div>

        <h2>Estética Integral Kami</h2>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Correo Electrónico</label>
            <input type="email" required />
          </div>

          <div className="field">
            <label>Contraseña</label>
            <input type="password" required />
          </div>

          <button type="submit" className="btn-primary">
            Iniciar Sesión
          </button>
        </form>

      </div>
    </div>
  );
}

export default Login;
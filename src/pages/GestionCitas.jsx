import { useState } from "react";

function GestionCitas() {
  const [citas] = useState([
    { id: 1, cliente: "María González", servicio: "Facial", hora: "10:00 AM" },
    { id: 2, cliente: "Ana López", servicio: "Masaje", hora: "12:00 PM" },
    { id: 3, cliente: "Carlos Ruiz", servicio: "Manicure", hora: "01:00 PM" }, // nueva cita
  ]);

  return (
    <div className="has-bottom-nav page gestion-citas">
      <h1 style={{ textAlign: "center", marginBottom: "1.5rem" }}>Gestión de Citas</h1>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Servicio</th>
              <th>Hora</th>
            </tr>
          </thead>
          <tbody>
            {citas.map((cita) => (
              <tr key={cita.id}>
                <td>{cita.cliente}</td>
                <td>{cita.servicio}</td>
                <td>{cita.hora}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default GestionCitas;
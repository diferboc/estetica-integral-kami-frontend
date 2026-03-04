import { useState } from "react";

function Colaboradoras() {
  const [equipo] = useState([
    { id: 1, nombre: "Camila Torres", especialidad: "Faciales" },
    { id: 2, nombre: "Daniela Ríos", especialidad: "Masajes" },
  ]);

  return (
    <div className="has-bottom-nav container colaboradoras-page">

      <div className="card">
        <h2>👩‍💼 Colaboradoras</h2>
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Especialidad</th>
            </tr>
          </thead>
          <tbody>
            {equipo.map((persona) => (
              <tr key={persona.id}>
                <td>{persona.nombre}</td>
                <td>{persona.especialidad}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Colaboradoras;
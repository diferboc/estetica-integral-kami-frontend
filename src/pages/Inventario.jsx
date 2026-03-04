import { useState } from "react";

function Inventario() {
  const [productos] = useState([
    { id: 1, nombre: "Crema facial", stock: 12 },
    { id: 2, nombre: "Aceite corporal", stock: 3 },
  ]);

  return (
    <div className="inventario-wrapper">

      <div className="card inventario-card">
        <h2>🧴 Inventario</h2>

        <table>
          <thead>
            <tr>
              <th>Producto</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.id}>
                <td>{p.nombre}</td>
                <td>{p.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Inventario;
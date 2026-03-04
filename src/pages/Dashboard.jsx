
const Dashboard = () => {
  const citasHoy = 5;
  const servicios = 10;
  const colaboradoras = 3;

  const ultimasCitas = [
    { id: 1, cliente: "María González", servicio: "Facial", hora: "10:00 AM" },
    { id: 2, cliente: "Ana López", servicio: "Masaje", hora: "12:00 PM" },
    { id: 3, cliente: "Carlos Ruiz", servicio: "Manicure", hora: "01:00 PM" },
    { id: 4, cliente: "Laura Medina", servicio: "Facial", hora: "02:00 PM" },
  ];

  return (
    <div className="dashboard-page">

      {/* Estadísticas */}
      <div className="card dashboard-box">
        <table>
          <thead>
            <tr>
              <th>Citas Hoy</th>
              <th>Servicios</th>
              <th>Colaboradoras</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{citasHoy}</td>
              <td>{servicios}</td>
              <td>{colaboradoras}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Últimas citas */}
      <div className="card dashboard-box">
        <table>
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Servicio</th>
              <th>Hora</th>
            </tr>
          </thead>
          <tbody>
            {ultimasCitas.map(cita => (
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
};

export default Dashboard;
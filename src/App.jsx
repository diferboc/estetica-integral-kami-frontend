import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import BottomNav from "./components/BottomNav";

import Login from "./pages/Login";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import GestionCitas from "./pages/GestionCitas";
import Inventario from "./pages/Inventario";
import Colaboradoras from "./pages/Colaboradoras";

function Layout() {
  const location = useLocation();
  const isLogin = location.pathname === "/";

  return (
    <>
      {!isLogin && <Navbar />}

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/citas" element={<GestionCitas />} />
        <Route path="/inventario" element={<Inventario />} />
        <Route path="/colaboradoras" element={<Colaboradoras />} />
        <Route path="/gestion-citas" element={<GestionCitas />} />
      </Routes>

      {!isLogin && <BottomNav />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Inicio from "./pages/Inicio";
import Catalogo from "./pages/Catalogo";
import NuevoLibro from "./pages/NuevoLibro";
import EditarLibro from "./pages/EditarLibro";
import AcercaDe from "./pages/AcercaDe";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/nuevo" element={<NuevoLibro />} />
        <Route path="/editar/:id" element={<EditarLibro />} />
        <Route path="/acerca" element={<AcercaDe />} />
      </Routes>
    </Layout>
  );
}

export default App;

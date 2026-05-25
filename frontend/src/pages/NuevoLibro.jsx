import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FormularioLibro from "../components/FormularioLibro";
import { useBiblioteca } from "../context/BibliotecaContext";

function NuevoLibro() {
  const { agregarLibro } = useBiblioteca();
  const navigate = useNavigate();
  const [enviando, setEnviando] = useState(false);

  const manejarSubmit = async (datos) => {
    setEnviando(true);
    try {
      await agregarLibro(datos);
      navigate("/catalogo");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
      <h1>Registrar nuevo libro</h1>
      <FormularioLibro
        onSubmit={manejarSubmit}
        enviando={enviando}
        tituloBoton="Registrar libro"
      />
    </>
  );
}

export default NuevoLibro;

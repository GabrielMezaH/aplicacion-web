import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import FormularioLibro from "../components/FormularioLibro";
import { useBiblioteca } from "../context/BibliotecaContext";
import { obtenerLibro } from "../services/api";

function EditarLibro() {
  const { id } = useParams();
  const { editarLibro } = useBiblioteca();
  const navigate = useNavigate();
  const [libro, setLibro] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    obtenerLibro(id)
      .then(setLibro)
      .catch(() => setError("No se encontró el libro solicitado."))
      .finally(() => setCargando(false));
  }, [id]);

  const manejarSubmit = async (datos) => {
    setEnviando(true);
    try {
      await editarLibro(id, datos);
      navigate("/catalogo");
    } finally {
      setEnviando(false);
    }
  };

  if (cargando) return <p>Cargando libro…</p>;
  if (error) return <p className="mensaje-error">{error}</p>;

  return (
    <>
      <h1>Editar libro</h1>
      <FormularioLibro
        libroInicial={libro}
        onSubmit={manejarSubmit}
        enviando={enviando}
        tituloBoton="Guardar cambios"
      />
    </>
  );
}

export default EditarLibro;

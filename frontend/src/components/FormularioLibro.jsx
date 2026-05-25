import { useState } from "react";

const valoresIniciales = {
  titulo: "",
  autor: "",
  isbn: "",
  disponible: true,
};

function FormularioLibro({ libroInicial, onSubmit, enviando, tituloBoton }) {
  const [formulario, setFormulario] = useState(
    libroInicial
      ? {
          titulo: libroInicial.titulo,
          autor: libroInicial.autor,
          isbn: libroInicial.isbn,
          disponible: libroInicial.disponible,
        }
      : valoresIniciales
  );
  const [errorLocal, setErrorLocal] = useState("");

  const manejarCambio = (e) => {
    const { name, value, type, checked } = e.target;
    setFormulario((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setErrorLocal("");
    if (!formulario.titulo.trim() || !formulario.autor.trim() || !formulario.isbn.trim()) {
      setErrorLocal("Complete todos los campos obligatorios.");
      return;
    }
    try {
      await onSubmit(formulario);
    } catch (err) {
      setErrorLocal(
        err.response?.data?.mensaje || "Error al guardar el libro."
      );
    }
  };

  return (
    <form className="panel" onSubmit={manejarEnvio}>
      {errorLocal && <p className="mensaje-error">{errorLocal}</p>}
      <div className="form-grupo">
        <label htmlFor="titulo">Título</label>
        <input
          id="titulo"
          name="titulo"
          value={formulario.titulo}
          onChange={manejarCambio}
          placeholder="Ej. Don Quijote de la Mancha"
        />
      </div>
      <div className="form-grupo">
        <label htmlFor="autor">Autor</label>
        <input
          id="autor"
          name="autor"
          value={formulario.autor}
          onChange={manejarCambio}
          placeholder="Ej. Miguel de Cervantes"
        />
      </div>
      <div className="form-grupo">
        <label htmlFor="isbn">ISBN</label>
        <input
          id="isbn"
          name="isbn"
          value={formulario.isbn}
          onChange={manejarCambio}
          placeholder="978-8499899644"
        />
      </div>
      <div className="form-grupo">
        <label>
          <input
            type="checkbox"
            name="disponible"
            checked={formulario.disponible}
            onChange={manejarCambio}
          />{" "}
          Disponible para préstamo
        </label>
      </div>
      <button type="submit" className="btn-primario" disabled={enviando}>
        {enviando ? "Guardando…" : tituloBoton}
      </button>
    </form>
  );
}

export default FormularioLibro;

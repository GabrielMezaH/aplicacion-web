import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useBiblioteca } from "../context/BibliotecaContext";

function Catalogo() {
  const {
    librosFiltrados,
    cargando,
    error,
    mensaje,
    filtro,
    establecerFiltro,
    borrarLibro,
    limpiarMensaje,
  } = useBiblioteca();

  useEffect(() => {
    if (mensaje) {
      const timer = setTimeout(limpiarMensaje, 4000);
      return () => clearTimeout(timer);
    }
  }, [mensaje, limpiarMensaje]);

  const confirmarEliminar = async (id, titulo) => {
    if (window.confirm(`¿Eliminar "${titulo}" del catálogo?`)) {
      try {
        await borrarLibro(id);
      } catch {
        alert("No se pudo eliminar el libro.");
      }
    }
  };

  return (
    <>
      <h1>Catálogo de libros</h1>
      {mensaje && <p className="mensaje-exito">{mensaje}</p>}
      {error && <p className="mensaje-error">{error}</p>}
      <div className="barra-filtros">
        <label htmlFor="filtro">Filtrar:</label>
        <select
          id="filtro"
          value={filtro}
          onChange={(e) => establecerFiltro(e.target.value)}
        >
          <option value="todos">Todos</option>
          <option value="disponibles">Disponibles</option>
          <option value="prestados">No disponibles</option>
        </select>
        <Link to="/nuevo" className="btn-primario" style={{ marginLeft: "auto" }}>
          + Nuevo libro
        </Link>
      </div>
      {cargando ? (
        <p>Cargando catálogo…</p>
      ) : librosFiltrados.length === 0 ? (
        <p className="lista-vacia">No hay libros que coincidan con el filtro.</p>
      ) : (
        <div className="tarjetas">
          {librosFiltrados.map((libro) => (
            <article key={libro.id} className="tarjeta">
              <h3>{libro.titulo}</h3>
              <p className="autor">{libro.autor}</p>
              <p>
                <small>ISBN: {libro.isbn}</small>
              </p>
              <span
                className={`badge ${
                  libro.disponible ? "badge-disponible" : "badge-prestado"
                }`}
              >
                {libro.disponible ? "Disponible" : "Prestado"}
              </span>
              <div className="acciones-tarjeta">
                <Link to={`/editar/${libro.id}`} className="btn-secundario">
                  Editar
                </Link>
                <button
                  type="button"
                  className="btn-peligro"
                  onClick={() => confirmarEliminar(libro.id, libro.titulo)}
                >
                  Eliminar
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}

export default Catalogo;

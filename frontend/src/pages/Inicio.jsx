import { Link } from "react-router-dom";
import { useBiblioteca } from "../context/BibliotecaContext";

function Inicio() {
  const { libros, cargando } = useBiblioteca();
  const disponibles = libros.filter((l) => l.disponible).length;

  return (
    <>
      <section className="hero">
        <h1>Gestión de biblioteca en línea</h1>
        <p>
          Aquí puede consultar el catálogo, registrar títulos nuevos y marcar si
          un libro está disponible o prestado.
        </p>
        <Link to="/catalogo" className="btn-primario" style={{ display: "inline-block" }}>
          Ver catálogo
        </Link>
      </section>
      <div className="estadisticas">
        <div className="stat">
          <strong>{cargando ? "…" : libros.length}</strong>
          <span>Libros en catálogo</span>
        </div>
        <div className="stat">
          <strong>{cargando ? "…" : disponibles}</strong>
          <span>Disponibles</span>
        </div>
      </div>
    </>
  );
}

export default Inicio;

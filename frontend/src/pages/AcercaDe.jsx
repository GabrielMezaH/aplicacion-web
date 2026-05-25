function AcercaDe() {
  return (
    <>
      <h1>Acerca de</h1>
      <div className="panel" style={{ maxWidth: "640px" }}>
        <p>
          Sistema de biblioteca desarrollado con React en el cliente y Node.js con
          Express en el servidor.
        </p>
        <h3>API</h3>
        <ul>
          <li>
            <code>GET /api/libros</code> — listar
          </li>
          <li>
            <code>POST /api/libros</code> — crear
          </li>
          <li>
            <code>PUT /api/libros/:id</code> — actualizar
          </li>
          <li>
            <code>DELETE /api/libros/:id</code> — eliminar
          </li>
        </ul>
        <p>
          Documentación:{" "}
          <a
            href="http://localhost:3001/api-docs"
            target="_blank"
            rel="noreferrer"
          >
            Swagger
          </a>
        </p>
      </div>
    </>
  );
}

export default AcercaDe;

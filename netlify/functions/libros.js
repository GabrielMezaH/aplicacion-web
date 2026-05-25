let libros = [
  {
    id: "1",
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    isbn: "978-0307474728",
    disponible: true,
  },
  {
    id: "2",
    titulo: "El principito",
    autor: "Antoine de Saint-Exupéry",
    isbn: "978-0156012195",
    disponible: true,
  },
];

const headers = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
};

function respuesta(statusCode, body) {
  return {
    statusCode,
    headers,
    body: body === undefined ? "" : JSON.stringify(body),
  };
}

exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers, body: "" };
  }

  const id = event.path.split("/").filter(Boolean).pop();
  const esId = id && id !== "libros";

  try {
    if (event.httpMethod === "GET" && !esId) {
      return respuesta(200, libros);
    }

    if (event.httpMethod === "GET" && esId) {
      const libro = libros.find((l) => l.id === id);
      if (!libro) return respuesta(404, { mensaje: "Libro no encontrado" });
      return respuesta(200, libro);
    }

    if (event.httpMethod === "POST" && !esId) {
      const datos = JSON.parse(event.body || "{}");
      const { titulo, autor, isbn, disponible = true } = datos;
      if (!titulo || !autor || !isbn) {
        return respuesta(400, {
          mensaje: "titulo, autor e isbn son obligatorios",
        });
      }
      const nuevo = {
        id: crypto.randomUUID(),
        titulo,
        autor,
        isbn,
        disponible,
      };
      libros.push(nuevo);
      return respuesta(201, nuevo);
    }

    if (event.httpMethod === "PUT" && esId) {
      const datos = JSON.parse(event.body || "{}");
      const indice = libros.findIndex((l) => l.id === id);
      if (indice === -1) {
        return respuesta(404, { mensaje: "Libro no encontrado" });
      }
      libros[indice] = { ...libros[indice], ...datos, id };
      return respuesta(200, libros[indice]);
    }

    if (event.httpMethod === "DELETE" && esId) {
      const indice = libros.findIndex((l) => l.id === id);
      if (indice === -1) {
        return respuesta(404, { mensaje: "Libro no encontrado" });
      }
      libros.splice(indice, 1);
      return respuesta(204);
    }

    return respuesta(405, { mensaje: "Método no permitido" });
  } catch {
    return respuesta(500, { mensaje: "Error en el servidor" });
  }
};

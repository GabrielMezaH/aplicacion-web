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

function obtenerLibros() {
  return libros;
}

function obtenerLibroPorId(id) {
  return libros.find((l) => l.id === id);
}

function crearLibro(libro) {
  libros.push(libro);
  return libro;
}

function actualizarLibro(id, datos) {
  const indice = libros.findIndex((l) => l.id === id);
  if (indice === -1) return null;
  libros[indice] = { ...libros[indice], ...datos, id };
  return libros[indice];
}

function eliminarLibro(id) {
  const indice = libros.findIndex((l) => l.id === id);
  if (indice === -1) return false;
  libros.splice(indice, 1);
  return true;
}

module.exports = {
  obtenerLibros,
  obtenerLibroPorId,
  crearLibro,
  actualizarLibro,
  eliminarLibro,
};

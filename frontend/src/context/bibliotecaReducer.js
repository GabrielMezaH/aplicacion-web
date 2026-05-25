export const acciones = {
  CARGAR_INICIO: "CARGAR_INICIO",
  CARGAR_EXITO: "CARGAR_EXITO",
  CARGAR_ERROR: "CARGAR_ERROR",
  FILTRAR: "FILTRAR",
  LIMPIAR_MENSAJE: "LIMPIAR_MENSAJE",
  ESTABLECER_MENSAJE: "ESTABLECER_MENSAJE",
};

export const estadoInicial = {
  libros: [],
  cargando: false,
  error: null,
  mensaje: null,
  filtro: "todos",
};

export function bibliotecaReducer(estado, action) {
  switch (action.type) {
    case acciones.CARGAR_INICIO:
      return { ...estado, cargando: true, error: null };
    case acciones.CARGAR_EXITO:
      return {
        ...estado,
        cargando: false,
        libros: action.payload,
        error: null,
      };
    case acciones.CARGAR_ERROR:
      return {
        ...estado,
        cargando: false,
        error: action.payload,
      };
    case acciones.FILTRAR:
      return { ...estado, filtro: action.payload };
    case acciones.LIMPIAR_MENSAJE:
      return { ...estado, mensaje: null, error: null };
    case acciones.ESTABLECER_MENSAJE:
      return { ...estado, mensaje: action.payload };
    default:
      return estado;
  }
}

export function filtrarLibros(libros, filtro) {
  if (filtro === "disponibles") {
    return libros.filter((l) => l.disponible);
  }
  if (filtro === "prestados") {
    return libros.filter((l) => !l.disponible);
  }
  return libros;
}

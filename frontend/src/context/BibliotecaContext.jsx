import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
} from "react";
import {
  actualizarLibro,
  crearLibro,
  eliminarLibro,
  obtenerLibros,
} from "../services/api";
import {
  acciones,
  bibliotecaReducer,
  estadoInicial,
  filtrarLibros,
} from "./bibliotecaReducer";

const BibliotecaContext = createContext(null);

export function BibliotecaProvider({ children }) {
  const [estado, dispatch] = useReducer(bibliotecaReducer, estadoInicial);

  const cargarLibros = useCallback(async () => {
    dispatch({ type: acciones.CARGAR_INICIO });
    try {
      const datos = await obtenerLibros();
      dispatch({ type: acciones.CARGAR_EXITO, payload: datos });
    } catch (err) {
      const mensaje =
        err.response?.data?.mensaje ||
        "No se pudo cargar el catálogo. Compruebe que el servidor esté encendido (puerto 3001).";
      dispatch({ type: acciones.CARGAR_ERROR, payload: mensaje });
    }
  }, []);

  useEffect(() => {
    cargarLibros();
  }, [cargarLibros]);

  const agregarLibro = async (libro) => {
    await crearLibro(libro);
    dispatch({
      type: acciones.ESTABLECER_MENSAJE,
      payload: "Libro registrado correctamente.",
    });
    await cargarLibros();
  };

  const editarLibro = async (id, libro) => {
    await actualizarLibro(id, libro);
    dispatch({
      type: acciones.ESTABLECER_MENSAJE,
      payload: "Libro actualizado correctamente.",
    });
    await cargarLibros();
  };

  const borrarLibro = async (id) => {
    await eliminarLibro(id);
    dispatch({
      type: acciones.ESTABLECER_MENSAJE,
      payload: "Libro eliminado del catálogo.",
    });
    await cargarLibros();
  };

  const establecerFiltro = (filtro) => {
    dispatch({ type: acciones.FILTRAR, payload: filtro });
  };

  const limpiarMensaje = () => {
    dispatch({ type: acciones.LIMPIAR_MENSAJE });
  };

  const librosFiltrados = filtrarLibros(estado.libros, estado.filtro);

  const valor = {
    ...estado,
    librosFiltrados,
    cargarLibros,
    agregarLibro,
    editarLibro,
    borrarLibro,
    establecerFiltro,
    limpiarMensaje,
  };

  return (
    <BibliotecaContext.Provider value={valor}>
      {children}
    </BibliotecaContext.Provider>
  );
}

export function useBiblioteca() {
  const contexto = useContext(BibliotecaContext);
  if (!contexto) {
    throw new Error("useBiblioteca debe usarse dentro de BibliotecaProvider");
  }
  return contexto;
}

import axios from "axios";

const baseURL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? "/api" : "http://localhost:3001/api");

const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

export async function obtenerLibros() {
  const { data } = await api.get("/libros");
  return data;
}

export async function obtenerLibro(id) {
  const { data } = await api.get(`/libros/${id}`);
  return data;
}

export async function crearLibro(libro) {
  const { data } = await api.post("/libros", libro);
  return data;
}

export async function actualizarLibro(id, libro) {
  const { data } = await api.put(`/libros/${id}`, libro);
  return data;
}

export async function eliminarLibro(id) {
  await api.delete(`/libros/${id}`);
}

export default api;

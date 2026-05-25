# Biblioteca Digital

Aplicación para administrar un catálogo de libros. El servidor expone una API REST y la página web consume esa API para listar, crear, editar y borrar registros.

## Qué necesita para ejecutarlo

- Node.js 18 o superior (con npm)
- Dos terminales abiertas, o el script `iniciar.sh` si ya tiene Node instalado

## Cómo ponerlo en marcha

### Opción rápida (un solo comando)

Desde la carpeta del proyecto:

```bash
chmod +x iniciar.sh
./iniciar.sh
```

### Opción manual (recomendada para revisión)

**Paso 1 — Servidor (API)**

```bash
cd backend
npm install
npm run dev
```

Debe aparecer el mensaje del puerto 3001. No cierre esta terminal.

**Paso 2 — Interfaz web**

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

Abra en el navegador: **http://localhost:5173**

> Si la página carga pero el catálogo sale vacío o con error, verifique que el paso 1 siga activo.

## Direcciones útiles

| Qué | URL |
|-----|-----|
| Aplicación | http://localhost:5173 |
| API (listado de libros) | http://localhost:3001/api/libros |
| Documentación Swagger | http://localhost:3001/api-docs |

## Cómo probar la aplicación (guía para evaluación)

1. Entrar a **Catálogo**: deben verse al menos dos libros de ejemplo.
2. Ir a **Nuevo libro**, llenar título, autor e ISBN, guardar. El libro debe aparecer en el catálogo.
3. Pulsar **Editar** en un libro, cambiar un dato y guardar.
4. Usar el filtro (Todos / Disponibles / No disponibles) y comprobar que la lista cambia.
5. **Eliminar** un libro y confirmar; debe desaparecer del listado.
6. Abrir **http://localhost:3001/api-docs** y probar `GET /api/libros` desde Swagger.

El back-end guarda los datos en memoria: al reiniciar el servidor vuelven los libros iniciales (los que trae el código por defecto).

## Estructura del repositorio

```
backend/    → Express, rutas /api/libros, Swagger
frontend/   → React (Vite), formularios y catálogo
docs/       → Documento de la actividad (entrega en PDF)
```

## Detener los servicios

En cada terminal donde corrió el proyecto: `Ctrl + C`.

Si usó `iniciar.sh`, un solo `Ctrl + C` detiene ambos.

## Publicar en Netlify

El archivo `netlify.toml` ya indica que el sitio se construye desde `frontend/` (no desde la raíz del repo). Tras conectar el repositorio en Netlify, no hace falta cambiar la carpeta de publicación manualmente.

1. En Netlify: **Site configuration → Build & deploy** y confirme que usa el `netlify.toml` del repositorio.
2. El **back-end** no corre en Netlify. Despliéguelo en [Render](https://render.com) con el archivo `render.yaml` del repo (o ejecute el back-end en otro servidor).
3. Cuando tenga la URL del API (ej. `https://biblioteca-api.onrender.com`), en Netlify agregue la variable de entorno:
   - Nombre: `VITE_API_URL`
   - Valor: `https://SU-API.onrender.com/api`
4. Vuelva a desplegar el sitio en Netlify (**Deploys → Trigger deploy**).

Repositorio: https://github.com/GabrielMezaH/aplicacion-web

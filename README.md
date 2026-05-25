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

Conecte el repositorio en Netlify; el archivo `netlify.toml` define el build del front-end y la API en `netlify/functions/`. La URL pública (ej. `https://biblioteca-digital.netlify.app`) sirve la interfaz y las rutas `/api/libros`.

Para desarrollo local sigue siendo necesario el back-end en `backend/` (puerto 3001).

Repositorio: https://github.com/GabrielMezaH/aplicacion-web

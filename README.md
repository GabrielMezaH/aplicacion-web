# Biblioteca Digital

Hola. Este proyecto es una aplicación web para llevar el catálogo de una biblioteca: ver libros, agregar nuevos, editarlos, marcar si están disponibles o prestados y eliminarlos cuando haga falta.

Está hecho con **React** en el front y **Node.js con Express** en el back. En internet también corre la API mediante funciones de Netlify, así que la versión publicada funciona sola sin instalar nada.

---

## Verlo en línea (sin instalar)

Si solo quiere probarlo, abra esto en el navegador:

**https://bibloteca-digital.netlify.app**

> El enlace dice *bibloteca* (así quedó nombrado el sitio en Netlify). Si busca `biblioteca-digital` con otra ortografía, puede toparse con otra página que no es este proyecto.

**Repositorio del código:** https://github.com/GabrielMezaH/aplicacion-web

---

## Qué puede hacer ahí

- **Inicio:** resumen de cuántos libros hay y cuántos están disponibles.
- **Catálogo:** lista de libros con filtro (todos, disponibles, no disponibles).
- **Nuevo libro:** formulario para registrar título, autor e ISBN.
- **Editar / Eliminar:** botones en cada tarjeta del catálogo.
- **Acerca de:** datos básicos del proyecto y de la API.

En la computadora, si levanta el proyecto en local, la documentación de la API con **Swagger** queda en http://localhost:3001/api-docs

---

## Cómo probarlo (paso a paso)

Sirve tanto en la página de Netlify como en local:

1. Entre a **Catálogo** — deberían aparecer dos libros de ejemplo.
2. Vaya a **Nuevo libro**, complete los campos y guarde. Tiene que salir en la lista.
3. Pulse **Editar**, cambie algo y guarde de nuevo.
4. Pruebe el **filtro** arriba del catálogo.
5. **Elimine** un libro y confirme; ya no debe verse.

En local, un paso extra: abra Swagger y ejecute `GET /api/libros` para ver la respuesta en JSON.

**Nota:** en local los datos viven en memoria. Si reinicia el servidor del back-end, vuelven los libros que trae el código por defecto. En Netlify pasa algo parecido al redeploy.

---

## Correrlo en su computadora

Necesita **Node.js 18 o superior** (con npm).

### Forma rápida

Desde la carpeta del proyecto:

```bash
chmod +x iniciar.sh
./iniciar.sh
```

Eso enciende el back y el front a la vez. Luego abra http://localhost:5173

Para apagarlo: `Ctrl + C` en esa terminal.

### Forma manual (dos terminales)

**Terminal 1 — API**

```bash
cd backend
npm install
npm run dev
```

Cuando diga que está en el puerto **3001**, déjela abierta.

**Terminal 2 — página web**

```bash
cd frontend
npm install
npm run dev
```

Abra http://localhost:5173

Si la página abre pero el catálogo da error, casi siempre es porque la terminal del back-end no está corriendo.

| Para qué | Dirección |
|----------|-----------|
| Aplicación | http://localhost:5173 |
| API | http://localhost:3001/api/libros |
| Swagger | http://localhost:3001/api-docs |

---

## Cómo está organizado el código

```
aplicacion-web/
├── backend/          → API REST (Express) y Swagger
├── frontend/         → Interfaz en React (Vite)
├── netlify/
│   └── functions/    → API en producción (Netlify)
├── netlify.toml      → Configuración del despliegue
├── iniciar.sh        → Arranca back + front en local
└── README.md         → Este archivo
```

---

## Si va a desplegarlo usted mismo en Netlify

El repo ya trae `netlify.toml`. Conecte el repositorio en Netlify y use la configuración del archivo; no hace falta publicar desde la raíz del proyecto.

La API en producción está en `netlify/functions/`. El front se construye desde `frontend/` y se publica en `frontend/dist`.

---

Cualquier duda con la instalación o la prueba, el flujo de arriba es el que usamos nosotros para revisar que todo funcione. Gracias por mirar el proyecto.

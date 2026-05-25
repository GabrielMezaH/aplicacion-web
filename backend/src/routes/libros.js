const express = require("express");
const { v4: uuidv4 } = require("uuid");
const {
  obtenerLibros,
  obtenerLibroPorId,
  crearLibro,
  actualizarLibro,
  eliminarLibro,
} = require("../data/libros");

const router = express.Router();

/**
 * @swagger
 * /api/libros:
 *   get:
 *     summary: Obtiene todos los libros
 *     tags: [Libros]
 *     responses:
 *       200:
 *         description: Lista de libros
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Libro'
 */
router.get("/", (req, res) => {
  res.json(obtenerLibros());
});

/**
 * @swagger
 * /api/libros/{id}:
 *   get:
 *     summary: Obtiene un libro por ID
 *     tags: [Libros]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Libro encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Libro'
 *       404:
 *         description: Libro no encontrado
 */
router.get("/:id", (req, res) => {
  const libro = obtenerLibroPorId(req.params.id);
  if (!libro) {
    return res.status(404).json({ mensaje: "Libro no encontrado" });
  }
  res.json(libro);
});

/**
 * @swagger
 * /api/libros:
 *   post:
 *     summary: Crea un nuevo libro
 *     tags: [Libros]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Libro'
 *     responses:
 *       201:
 *         description: Libro creado
 */
router.post("/", (req, res) => {
  const { titulo, autor, isbn, disponible = true } = req.body;
  if (!titulo || !autor || !isbn) {
    return res
      .status(400)
      .json({ mensaje: "titulo, autor e isbn son obligatorios" });
  }
  const nuevoLibro = {
    id: uuidv4(),
    titulo,
    autor,
    isbn,
    disponible,
  };
  crearLibro(nuevoLibro);
  res.status(201).json(nuevoLibro);
});

/**
 * @swagger
 * /api/libros/{id}:
 *   put:
 *     summary: Actualiza un libro existente
 *     tags: [Libros]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Libro'
 *     responses:
 *       200:
 *         description: Libro actualizado
 *       404:
 *         description: Libro no encontrado
 */
router.put("/:id", (req, res) => {
  const actualizado = actualizarLibro(req.params.id, req.body);
  if (!actualizado) {
    return res.status(404).json({ mensaje: "Libro no encontrado" });
  }
  res.json(actualizado);
});

/**
 * @swagger
 * /api/libros/{id}:
 *   delete:
 *     summary: Elimina un libro
 *     tags: [Libros]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Libro eliminado
 *       404:
 *         description: Libro no encontrado
 */
router.delete("/:id", (req, res) => {
  const eliminado = eliminarLibro(req.params.id);
  if (!eliminado) {
    return res.status(404).json({ mensaje: "Libro no encontrado" });
  }
  res.status(204).send();
});

module.exports = router;

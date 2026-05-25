const swaggerJsdoc = require("swagger-jsdoc");

const opciones = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Biblioteca Digital",
      version: "1.0.0",
      description:
        "API REST para la gestión de libros. Documentación generada con Swagger.",
    },
    servers: [
      {
        url: "http://localhost:3001",
        description: "Servidor de desarrollo",
      },
    ],
    components: {
      schemas: {
        Libro: {
          type: "object",
          required: ["titulo", "autor", "isbn"],
          properties: {
            id: { type: "string", example: "uuid-generado" },
            titulo: { type: "string", example: "Don Quijote de la Mancha" },
            autor: { type: "string", example: "Miguel de Cervantes" },
            isbn: { type: "string", example: "978-8499899644" },
            disponible: { type: "boolean", example: true },
          },
        },
        Error: {
          type: "object",
          properties: {
            mensaje: { type: "string" },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.js"],
};

const especificacion = swaggerJsdoc(opciones);

module.exports = especificacion;

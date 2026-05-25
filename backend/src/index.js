const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const especificacion = require("./swagger");
const librosRouter = require("./routes/libros");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(especificacion));
app.use("/api/libros", librosRouter);

app.get("/", (req, res) => {
  res.json({
    mensaje: "API Biblioteca Digital",
    documentacion: "/api-docs",
    endpoints: "/api/libros",
  });
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
  console.log(`Swagger UI en http://localhost:${PORT}/api-docs`);
});

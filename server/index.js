require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { sequelize } = require("./models");
const authRoutes = require("./routes/auth");
const petRoutes = require("./routes/pets");
const taskRoutes = require("./routes/tasks");
const thirdparty = require("./routes/thirdparty");
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 3000;

// Swagger setup
const options = {
  definition: {
    openapi: "3.0.0",
    info: { title: "PetCare API", version: "1.0.0" },
    servers: [{ url: `http://localhost:${port}/api` }]
  },
  apis: ["./routes/*.js"]
};
const openapiSpec = swaggerJsdoc(options);
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(openapiSpec));

app.use("/api/auth", authRoutes);
app.use("/api/pets", petRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/thirdparty", thirdparty);

// health
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

async function start() {
  await sequelize.sync(); // for demo; in production use migrations
  app.listen(port, () => console.log(`Server running on ${port}`));
}

start();
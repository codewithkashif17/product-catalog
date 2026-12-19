require("dotenv").config();
const express = require("express");
const path = require("path");
const cors = require("cors");

const productRoutes = require("./backend/routes/products");
const categoryRoutes = require("./backend/routes/categories");
const supplierRoutes = require("./backend/routes/suppliers");
const dashboardRoutes = require("./backend/routes/dashboard");
const { notFound, errorHandler } = require("./backend/middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.use("/api", notFound);
app.use(errorHandler);

module.exports = app;

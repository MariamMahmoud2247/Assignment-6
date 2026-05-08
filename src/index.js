import express from "express";

import "./database/connection.js";

import productRoutes from "./modules/products/product.routes.js";
import supplierRoutes from "./modules/suppliers/supplier.routes.js";
import salesRoutes from "./modules/sales/sales.routes.js";

const app = express();

app.use(express.json());

app.use("/products", productRoutes);

app.use("/suppliers", supplierRoutes);

app.use("/sales", salesRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
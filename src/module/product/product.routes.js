import { Router } from "express";

import {
  getProducts,
  addProduct,
  updateBread,
  deleteEggs,
  highestStock,
  neverSold
} from "./product.controller.js";

const router = Router();

router.get("/", getProducts);

router.post("/", addProduct);

router.patch("/bread", updateBread);

router.delete("/eggs", deleteEggs);

router.get("/highest-stock", highestStock);

router.get("/never-sold", neverSold);

export default router;
import { Router } from "express";

import {
  getSuppliers,
  suppliersWithF
} from "./supplier.controller.js";

const router = Router();

router.get("/", getSuppliers);

router.get("/f", suppliersWithF);

export default router;
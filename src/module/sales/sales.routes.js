import { Router } from "express";

import {
  addSale,
  salesDetails,
  totalSold
} from "./sales.controller.js";

const router = Router();

router.post("/", addSale);

router.get("/details", salesDetails);

router.get("/total-sold", totalSold);

export default router;
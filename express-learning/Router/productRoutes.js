import express from "express";
import { product, productById } from "../controller/productController.js";
const router = express.Router();
router.get("/", product);

router.get("/:id", productById);

export default router;

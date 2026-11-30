import express from "express";
import {
  getMethod,
  postMethod,
  putMethod,
  deleteMethod,
} from "./Router/product-man-controller.js";


const router = express.Router();
router.use(express.json());

router.get("/", getMethod);

router.post("/", postMethod);

router.put("/:id", putMethod);

router.delete("/:id", deleteMethod);

export default router;

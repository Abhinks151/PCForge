import express from "express";
import upload from "../middlewares/multer.js";
import {
  addProduct,
  checkout,
  getAllProducts,
} from "../controllers/productController.js";

const router = express.Router();

router.post("/products", upload.single("image"), addProduct);
router.get("/products", getAllProducts);
router.post("/checkout", checkout);

export default router;
